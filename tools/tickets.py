"""Small persistent ticket queue contract; the parent agent owns all writes."""
import re
from copy import deepcopy
from pathlib import PurePosixPath

STATUSES = {'pending', 'in_progress', 'implemented', 'accepted', 'needs_review', 'blocked'}


def validate_queue(data):
    if not isinstance(data, dict) or type(data.get('durationInFrames')) is not int or data['durationInFrames'] < 1:
        raise ValueError('durationInFrames must be a positive integer')
    tickets = data.get('tickets')
    if not isinstance(tickets, list) or not tickets:
        raise ValueError('tickets must be a nonempty list')
    cursor, seen, paths = 0, set(), set()
    for t in tickets:
        if not isinstance(t, dict) or not isinstance(t.get('id'), str) or not re.fullmatch(r'T[0-9]+', t['id']) or t['id'] in seen:
            raise ValueError('Unique ticket IDs like T01 are required')
        tid = t['id']
        if type(t.get('startFrame')) is not int or type(t.get('endFrame')) is not int or t['startFrame'] != cursor or t['endFrame'] <= cursor:
            raise ValueError(f'{tid}: ranges must be contiguous, positive, half-open')
        cursor = t['endFrame']
        for key in ('objective', 'entryState', 'exitState', 'implementation'):
            if not isinstance(t.get(key), str) or not t[key].strip():
                raise ValueError(f'{tid}: {key} required')
        file = PurePosixPath(t['implementation'])
        if (file.parts[:2] != ('implementation', 'sequences') or '..' in file.parts or '\\' in t['implementation']
                or file.suffix != '.tsx' or str(file) in paths or len(file.parts) != 3):
            raise ValueError(f'{tid}: unique implementation/sequences/*.tsx path required')
        paths.add(str(file))
        for key in ('passages', 'references', 'assets', 'dependencies'):
            if not isinstance(t.get(key), list) or not all(isinstance(v, str) and v.strip() for v in t[key]):
                raise ValueError(f'{tid}: {key} must be a string list')
        if not t['passages'] or not set(t['dependencies']) <= seen:
            raise ValueError(f'{tid}: passages required; dependencies must precede ticket')
        if type(t.get('complex')) is not bool or t.get('status') not in STATUSES or type(t.get('attempts')) is not int or not 0 <= t['attempts'] <= 2:
            raise ValueError(f'{tid}: invalid complexity, status or retry count')
        if 'review' not in t or (t['review'] is not None and not isinstance(t['review'], dict)):
            raise ValueError(f'{tid}: review must be null or an object')
        if t['status'] in {'accepted', 'needs_review', 'blocked'} and not (t['review'] or {}).get('note'):
            raise ValueError(f'{tid}: terminal/blocked status needs a review note')
        seen.add(tid)
    if cursor != data['durationInFrames']:
        raise ValueError('Ticket ranges must cover full narration')
    if sum(t['status'] == 'in_progress' for t in tickets) > 1:
        raise ValueError('Serial execution allows only one in-progress ticket')
    return data


def compact_queue(data, tid=None):
    """Small CLI response, not a replacement for persisted queue data."""
    rows = data['tickets']
    by_id = {t['id']: t for t in rows}
    counts = {s: sum(t['status'] == s for t in rows) for s in sorted(STATUSES)}
    ready = next((t['id'] for t in rows if t['status'] == 'pending' and
                  all(by_id[d]['status'] in {'accepted', 'needs_review'} for d in t['dependencies'])), None)
    result = {'total': len(rows), 'counts': counts, 'nextCandidate': ready,
              'active': next((t['id'] for t in rows if t['status'] == 'in_progress'), None)}
    if tid is not None:
        t = by_id[tid]
        result.update(ticket=tid, status=t['status'], attempts=t['attempts'])
    return result


def update_ticket(data, tid, status, note='', evidence=None, retry=False, reopen=False):
    validate_queue(data)
    working = deepcopy(data)
    t = next((t for t in working['tickets'] if t['id'] == tid), None)
    if t is None:
        raise ValueError(f'Unknown ticket {tid}')
    before = t['status']
    if status in {'accepted', 'needs_review', 'blocked'} and not note.strip():
        raise ValueError('Explicit review note required')
    transitions = {
        'pending': {'in_progress', 'blocked'},
        'in_progress': {'implemented', 'needs_review', 'blocked'},
        'implemented': {'accepted', 'needs_review', 'pending'},
        'needs_review': {'pending'}, 'blocked': {'pending'}, 'accepted': set(),
    }
    if reopen:
        if retry or status != 'pending' or not note or before not in {'accepted', 'needs_review', 'implemented', 'blocked'}:
            raise ValueError('Reopen requires explicit user-directed revision note and pending status')
        t['attempts'] = 0
    elif status not in transitions[before]:
        raise ValueError(f'Invalid transition {before} -> {status}')
    elif status == 'pending' and before != 'blocked':
        if not retry or t['attempts'] >= 2 or not note:
            raise ValueError('Automatic retry needs a note and remaining budget (max 2)')
        t['attempts'] += 1
    elif retry:
        raise ValueError('--retry requires a return to pending')
    if status == 'in_progress':
        by_id = {x['id']: x for x in working['tickets']}
        if any(by_id[d]['status'] not in {'accepted', 'needs_review'} for d in t['dependencies']):
            raise ValueError('Dependencies not ready; mark blocked if necessary')
        # A needs_review dependency needs an explicit parent judgment of usable state.
        if any(by_id[d]['status'] == 'needs_review' for d in t['dependencies']) and not note:
            raise ValueError('Document why unresolved dependency remains usable')
    t['status'] = status
    if note or evidence:
        t['review'] = {'note': note, 'evidence': evidence or []}
    validate_queue(working)
    data.update(working)
    return data
