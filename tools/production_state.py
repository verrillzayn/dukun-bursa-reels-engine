"""Canonical production state helpers; no stage grants authority."""
STAGES = ['analysis', 'asset-planning', 'acquisition', 'storyboard', 'awaiting-approval',
          'production', 'full-preview', 'revision', 'done', 'blocked',
          # Historical stage names remain readable/updatable; no migration required.
          'sample-preview', 'full-implementation-no-preview', 'revision-review',
          'revision-preview', 'full-redesign-preview', 'motion-revision-preview']


def normalize_notes(state):
    notes = state.get('notes', [])
    if not isinstance(notes, list):
        raise ValueError('notes must be a list')
    normalized = []
    for note in notes:
        if isinstance(note, str):
            normalized.append({'stage': None, 'note': note})
        elif isinstance(note, dict) and isinstance(note.get('note'), str):
            normalized.append(dict(note))
        else:
            raise ValueError('Invalid production note')
    state['notes'] = normalized
    return state


def update_status(state, stage, note, next_action=None):
    if stage not in STAGES or not note.strip():
        raise ValueError('Valid stage and note required')
    normalize_notes(state)
    state['stage'] = stage
    state['notes'].append({'stage': stage, 'note': note})
    if next_action is not None:
        state['nextAction'] = next_action
    state.setdefault('approvals', [])
    return state


def summary(state):
    notes = normalize_notes(state)['notes']
    lines = ['# Production', '', f"Current stage: {state['stage']}", '']
    if notes:
        lines += ['Latest: ' + notes[-1]['note'], '']
    if state.get('nextAction'):
        lines += ['Next: ' + str(state['nextAction']), '']
    for key in ('decisions', 'blockers'):
        value = state.get(key)
        if value:
            lines += [key.capitalize() + ':']
            lines += [f'- {k}: {v}' for k, v in value.items()] if isinstance(value, dict) else [f'- {v}' for v in value] if isinstance(value, list) else [str(value)]
            lines += ['']
    lines += ['Recorded approval count: ' + str(len(state.get('approvals', []))),
              'See production.json for exact approval wording and history. Stage changes do not grant permission.', '']
    return '\n'.join(lines)
