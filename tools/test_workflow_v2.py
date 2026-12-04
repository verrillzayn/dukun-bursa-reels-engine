import copy
import unittest
import json
import tempfile
from pathlib import Path
from production_step import run_step
from production_state import update_status, summary
from tickets import validate_queue, update_ticket, compact_queue


def queue():
    return {'durationInFrames': 60, 'tickets': [
        {'id': f'T0{i}', 'startFrame': (i-1)*30, 'endFrame': i*30, 'objective':'x',
         'entryState':'start', 'exitState':'end', 'implementation': f'implementation/sequences/T0{i}.tsx',
         'passages':[f'S0{i}'], 'references':[], 'assets':[], 'dependencies':[],
         'complex':False, 'status':'pending', 'attempts':0, 'review':None} for i in (1,2)]}


class WorkflowTests(unittest.TestCase):
    def test_state_old_and_new_notes_keep_approvals_and_compact_summary(self):
        state = {'stage':'storyboard','notes':['old',{'stage':'storyboard','note':'new'}],'approvals':[{'scope':'storyboard'}]}
        update_status(state,'production','started','T01')
        self.assertEqual(state['approvals'], [{'scope':'storyboard'}])
        self.assertIn('Latest: started',summary(state))
        self.assertNotIn('old',summary(state))

    def test_ticket_ranges_and_serial(self):
        q = queue(); validate_queue(q)
        q['tickets'][1]['startFrame'] = 31
        with self.assertRaises(ValueError): validate_queue(q)
        q = queue(); update_ticket(q,'T01','in_progress')
        with self.assertRaises(ValueError): update_ticket(copy.deepcopy(q),'T02','in_progress')

    def test_retry_budget_and_independent_progress(self):
        q = queue()
        for n in range(3):
            update_ticket(q,'T01','in_progress'); update_ticket(q,'T01','implemented')
            if n < 2: update_ticket(q,'T01','pending','fix',retry=True)
        with self.assertRaises(ValueError): update_ticket(q,'T01','pending','fix',retry=True)
        update_ticket(q,'T01','needs_review','unresolved')
        update_ticket(q,'T02','in_progress')
        self.assertEqual(q['tickets'][0]['attempts'],2)

    def test_compact_queue_does_not_leak_or_mutate_full_state(self):
        q = queue(); q['tickets'][1]['dependencies'] = ['T01']
        update_ticket(q,'T01','in_progress')
        update_ticket(q,'T01','implemented')
        update_ticket(q,'T01','accepted','reviewed', ['analysis/large-evidence.md'])
        original = copy.deepcopy(q)
        small = compact_queue(q,'T01')
        self.assertEqual(small['ticket'],'T01')
        self.assertEqual(small['counts']['accepted'],1)
        self.assertEqual(small['nextCandidate'],'T02')
        self.assertNotIn('tickets',small)
        self.assertEqual(q,original)

    def test_dependencies_and_reopen(self):
        q = queue(); q['tickets'][1]['dependencies']=['T01']
        with self.assertRaises(ValueError): update_ticket(q,'T02','in_progress')
        update_ticket(q,'T01','in_progress'); update_ticket(q,'T01','implemented'); update_ticket(q,'T01','accepted','reviewed')
        update_ticket(q,'T01','pending','actual user revision',reopen=True)
        self.assertEqual(q['tickets'][0]['attempts'],0)

class ProductionStepTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.folder = Path(self.temp.name)
        self.path = self.folder / 'tickets.json'
        self.q = queue()
        self.save()
        (self.folder / 'production.json').write_text(json.dumps({
            'stage':'production', 'approvals':[{'scope':'storyboard'}], 'nextAction':'T01'}))
        for t in self.q['tickets']:
            file = self.folder / t['implementation']; file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text('// fixture')

    def save(self):
        self.path.write_text(json.dumps(self.q))

    def step(self, *args, **kwargs):
        return run_step(self.folder, *args, **kwargs)

    def test_start_finish_and_next_candidate(self):
        before_state = (self.folder / 'production.json').read_bytes()
        start = self.step('start')
        self.assertEqual(start['packet']['id'], 'T01')
        self.assertNotIn('tickets', start)
        with self.assertRaises(ValueError): self.step('start')
        finish = self.step('finish','T01',verdict='accepted',note='actual scoped review',evidence=['frame.png'])
        self.assertEqual(finish['nextCandidate'],'T02')
        self.assertEqual(finish['status'],'accepted')
        self.assertEqual(json.loads(self.path.read_text())['tickets'][0]['review']['evidence'],['frame.png'])
        self.assertEqual((self.folder / 'production.json').read_bytes(), before_state)
        self.assertEqual(self.step('start')['packet']['id'],'T02')

    def test_retry_budget_atomic_and_resume(self):
        for n in range(2):
            self.step('start','T01')
            self.assertEqual(self.step('finish','T01',verdict='retry',note='fix')['attempts'],n+1)
        self.step('start','T01')
        before = self.path.read_bytes()
        with self.assertRaises(ValueError): self.step('finish','T01',verdict='retry',note='third retry')
        self.assertEqual(self.path.read_bytes(),before)
        self.assertEqual(self.step('resume')['outstanding'][0]['id'],'T01')
        self.assertEqual(self.step('finish','T01',verdict='needs_review',note='unresolved')['status'],'needs_review')

    def test_dependencies_and_missing_file(self):
        self.q['tickets'][1]['dependencies']=['T01']; self.save()
        self.step('start')
        (self.folder / self.q['tickets'][0]['implementation']).unlink()
        before = self.path.read_bytes()
        with self.assertRaises(ValueError): self.step('finish','T01',verdict='accepted',note='missing')
        self.assertEqual(self.path.read_bytes(),before)
        self.step('finish','T01',verdict='needs_review',note='unresolved')
        with self.assertRaises(ValueError): self.step('start')
        with self.assertRaises(ValueError): self.step('start','T02')
        self.assertEqual(self.step('start','T02',note='explicit usable dependency judgment')['packet']['id'],'T02')

    def test_inventory_and_existing_implemented_recovery(self):
        update_ticket(self.q,'T01','in_progress'); update_ticket(self.q,'T01','implemented'); self.save()
        with self.assertRaises(ValueError): self.step('start')
        self.assertEqual(self.step('resume')['outstanding'][0]['status'],'implemented')
        (self.folder / 'analysis').mkdir()
        inventory = self.folder / 'analysis/inventory.json'
        inventory.write_text(json.dumps({'audio':{'durationInFrames':61}}))
        before = self.path.read_bytes()
        with self.assertRaises(ValueError): self.step('finish','T01',verdict='accepted',note='reviewed')
        self.assertEqual(self.path.read_bytes(),before)
        inventory.write_text(json.dumps({'audio':{'durationInFrames':60}}))
        self.assertEqual(self.step('finish','T01',verdict='accepted',note='reviewed')['status'],'accepted')

if __name__ == '__main__': unittest.main()
