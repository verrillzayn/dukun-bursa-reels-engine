import copy
import unittest
from production_state import update_status, summary
from tickets import validate_queue, update_ticket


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

    def test_dependencies_and_reopen(self):
        q = queue(); q['tickets'][1]['dependencies']=['T01']
        with self.assertRaises(ValueError): update_ticket(q,'T02','in_progress')
        update_ticket(q,'T01','in_progress'); update_ticket(q,'T01','implemented'); update_ticket(q,'T01','accepted','reviewed')
        update_ticket(q,'T01','pending','actual user revision',reopen=True)
        self.assertEqual(q['tickets'][0]['attempts'],0)

if __name__ == '__main__': unittest.main()
