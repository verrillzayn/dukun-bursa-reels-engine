"""Compact, single-parent ticket operations. No model calls or inferred approvals."""
import argparse
import json
import re
import sys
from pathlib import Path

from tickets import compact_queue, update_ticket, validate_queue

ROOT = Path(__file__).resolve().parents[1]


def load_json(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def atomic_save(path, data):
    temp = path.with_suffix(path.suffix + '.tmp')
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    temp.replace(path)


def episode_folder(root, slug):
    if not re.fullmatch(r'[a-z0-9][a-z0-9_-]*', slug):
        raise ValueError('Invalid episode slug')
    base = (root / 'episodes').resolve()
    folder = (base / slug).resolve()
    if not folder.is_relative_to(base) or not folder.is_dir():
        raise ValueError('Episode not found or outside episodes')
    return folder


def local_file(folder, relative):
    path = (folder / relative).resolve()
    if not path.is_relative_to(folder):
        raise ValueError('Path outside episode')
    return path


def run_step(folder, command, tid=None, note='', evidence=None, verdict=None):
    folder = folder.resolve()
    path = local_file(folder, 'tickets.json')
    if command == 'resume':
        state = load_json(local_file(folder, 'production.json'))
        result = {'stage': state['stage'], 'approvalCount': len(state.get('approvals', [])),
                  'nextAction': state.get('nextAction'),
                  'handoff': 'analysis/production-handoff.md' if local_file(folder, 'analysis/production-handoff.md').is_file() else None,
                  'authorization': 'Read actual relevant approval before acting; stage/count is not authorization.'}
        if not path.is_file():
            return result
    data = validate_queue(load_json(path))
    inventory = local_file(folder, 'analysis/inventory.json')
    if inventory.is_file() and load_json(inventory)['audio']['durationInFrames'] != data['durationInFrames']:
        raise ValueError('Ticket duration differs from measured narration')
    rows = {t['id']: t for t in data['tickets']}
    outstanding = [t for t in rows.values() if t['status'] in {'in_progress', 'implemented'}]
    if command == 'resume':
        result['queue'] = compact_queue(data)
        result['outstanding'] = [{'id': t['id'], 'status': t['status'], 'attempts': t['attempts']} for t in outstanding]
        return result
    if command == 'start':
        if outstanding:
            raise ValueError('Recover or finish outstanding ticket(s) before starting another: ' + ', '.join(t['id'] for t in outstanding))
        selected = tid or compact_queue(data)['nextCandidate']
        if selected is None:
            return compact_queue(data)
        if selected not in rows or rows[selected]['status'] != 'pending':
            raise ValueError('Start requires a pending ticket')
        unresolved = [d for d in rows[selected]['dependencies'] if rows[d]['status'] == 'needs_review']
        if unresolved and (not tid or not note.strip()):
            raise ValueError('Specify ticket and why unresolved dependencies are usable: ' + ', '.join(unresolved))
        update_ticket(data, selected, 'in_progress', note)
        atomic_save(path, data)
        result = compact_queue(data, selected)
        result['packet'] = next(t for t in data['tickets'] if t['id'] == selected)
        return result
    if command != 'finish' or verdict not in {'accepted', 'needs_review', 'retry'}:
        raise ValueError('Invalid finish verdict')
    if not note.strip() or tid not in rows or rows[tid]['status'] not in {'in_progress', 'implemented'}:
        raise ValueError('Finish requires an outstanding ticket and explicit review note')
    if any(t['id'] != tid for t in outstanding):
        raise ValueError('Multiple outstanding tickets; recover manually before finishing')
    if verdict == 'accepted' and not local_file(folder, rows[tid]['implementation']).is_file():
        raise ValueError('Cannot accept missing implementation')
    if rows[tid]['status'] == 'in_progress' and verdict != 'needs_review':
        update_ticket(data, tid, 'implemented')
    update_ticket(data, tid, 'pending' if verdict == 'retry' else verdict,
                  note, evidence, retry=verdict == 'retry')
    # All transitions validated before the single write. Failed retry leaves the disk unchanged.
    atomic_save(path, data)
    return compact_queue(data, tid)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='command', required=True)
    for command in ('resume', 'start', 'finish'):
        p = sub.add_parser(command)
        p.add_argument('slug')
        if command == 'start':
            p.add_argument('--ticket')
            p.add_argument('--note', default='')
        elif command == 'finish':
            p.add_argument('ticket')
            p.add_argument('--verdict', choices=['accepted', 'needs_review', 'retry'], required=True)
            p.add_argument('--note', required=True)
            p.add_argument('--evidence', action='append', default=[])
    a = parser.parse_args()
    result = run_step(episode_folder(ROOT, a.slug), a.command, getattr(a, 'ticket', None),
                      getattr(a, 'note', ''), getattr(a, 'evidence', None), getattr(a, 'verdict', None))
    print(json.dumps(result, ensure_ascii=False, separators=(',', ':')))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, TypeError) as error:
        print(f'ERROR: {error}', file=sys.stderr)
        sys.exit(1)
