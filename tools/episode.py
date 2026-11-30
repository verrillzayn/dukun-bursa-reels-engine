"""Mechanical episode operations. Never edits narration, infers approval, or exports video."""
import argparse
import hashlib
import json
import math
import re
import shutil
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
from production_state import STAGES, update_status, summary
from tickets import validate_queue, update_ticket, compact_queue


def inside(base, path):
    base, path = base.resolve(), path.resolve()
    if not path.is_relative_to(base):
        raise ValueError(f'Path must stay inside {base.name}: {path}')
    return path


def episode(slug):
    if not re.fullmatch(r'[a-z0-9][a-z0-9_-]*', slug):
        raise ValueError('Slug must use lowercase letters, digits, hyphens or underscores')
    return inside(ROOT / 'episodes', ROOT / 'episodes' / slug)


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + '.tmp')
    temp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    temp.replace(path)


def files(directory):
    if not directory.exists():
        return []
    result = []
    for path in sorted(directory.rglob('*')):
        if path.is_symlink():
            raise ValueError(f'Symlinks are not portable assets: {path.name}')
        inside(directory, path)
        if path.is_file():
            result.append(path)
    return result


def digest(path):
    hasher = hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            hasher.update(block)
    return hasher.hexdigest()


def wav_metadata(path, fps):
    if not math.isfinite(fps) or fps <= 0:
        raise ValueError('fps must be positive')
    with wave.open(str(path), 'rb') as audio:
        seconds = audio.getnframes() / audio.getframerate()
        if seconds <= 0:
            raise ValueError('Narration must contain audio samples')
        return {'durationSeconds': seconds, 'durationInFrames': math.ceil(seconds * fps),
                'fps': fps, 'sampleRate': audio.getframerate(), 'channels': audio.getnchannels(),
                'sampleWidth': audio.getsampwidth(), 'samples': audio.getnframes()}


def validate_captions(rows, seconds, transcript=None):
    if not isinstance(rows, list) or not rows:
        raise ValueError('Captions must be a nonempty Caption[] array')
    if not math.isfinite(seconds) or seconds <= 0:
        raise ValueError('duration must be positive')
    previous_end = 0
    for index, word in enumerate(rows):
        if not isinstance(word, dict) or not isinstance(word.get('text'), str) or not word['text'].strip():
            raise ValueError(f'Caption {index}: text required')
        for key in ['startMs', 'endMs']:
            if type(word.get(key)) not in [int, float] or not math.isfinite(word[key]):
                raise ValueError(f'Caption {index}: finite {key} required')
        if not 0 <= word['startMs'] < word['endMs'] <= seconds * 1000 + 0.001:
            raise ValueError(f'Caption {index}: timestamp outside narration')
        if word['startMs'] < previous_end:
            raise ValueError(f'Caption {index}: overlapping or unordered timestamps')
        for key in ['timestampMs', 'confidence']:
            if key not in word or (word[key] is not None and
                    (type(word[key]) not in [int, float] or not math.isfinite(word[key]))):
                raise ValueError(f'Caption {index}: {key} must be numeric or null')
        previous_end = word['endMs']
    if transcript is not None and ' '.join(w['text'].strip() for w in rows).split() != transcript.split():
        raise ValueError('Caption words do not match supplied transcript')
    return {'words': len(rows), 'timestamps': 'valid', 'transcriptMatch': transcript is not None,
            'note': 'Structural validation only; does not prove perceptual speech sync'}


def sync_assets(folder):
    target = inside(ROOT / 'public', ROOT / 'public' / 'episodes' / folder.name)
    count = 0
    for section in ['input', 'assets']:
        for source in files(folder / section):
            dest = inside(target, target / source.relative_to(folder))
            dest.parent.mkdir(parents=True, exist_ok=True)
            if not dest.exists() or digest(source) != digest(dest):
                shutil.copy2(source, dest)
                count += 1
    return {'copied': count, 'target': target.relative_to(ROOT).as_posix(),
            'note': 'Regular copies. Unreferenced old copies are retained; no source is deleted.'}


def recent_history(exclude=None, query=None):
    records = []
    sequences = set()
    for path in sorted((ROOT / 'production-memory' / 'episodes').glob('*/record.json')):
        inside(ROOT, path)
        record = json.loads(path.read_text(encoding='utf-8-sig'))
        if type(record.get('sequence')) is not int or record['sequence'] < 1:
            raise ValueError(f'Invalid production sequence: {path.name}')
        if record['sequence'] in sequences:
            raise ValueError('Duplicate production-memory sequence')
        sequences.add(record['sequence'])
        if not isinstance(record.get('episodeId'), str) or not isinstance(record.get('findings'), list):
            raise ValueError('History needs episodeId and findings')
        if record['episodeId'] == exclude:
            continue
        records.append({**record, 'record': path.relative_to(ROOT).as_posix()})
    recent = sorted(records, key=lambda r: r['sequence'], reverse=True)[:3]
    result = {'episodes': recent, 'note': 'Recent records are not automatic approval or global rules.'}
    if query:
        terms = set(re.findall(r'[\w-]+', query.casefold()))
        candidates = []
        recent_ids = {r['episodeId'] for r in recent}
        for record in records:
            if record['episodeId'] in recent_ids:
                continue
            for finding in record['findings']:
                haystack = ' '.join(str(finding.get(k, '')) for k in ('scope', 'summary', 'tags')).casefold()
                score = len(terms & set(re.findall(r'[\w-]+', haystack)))
                if score:
                    candidates.append((score, record['sequence'], record['episodeId'], finding, record['record']))
        candidates.sort(key=lambda item: (item[0], item[1]), reverse=True)
        result['relevantFindings'] = [{'episodeId': eid, 'finding': f, 'record': path}
                                      for _, _, eid, f, path in candidates[:3]]
    return result


def bind_inputs(folder, audio, transcript, outline, supporting=()):
    input_folder = inside(folder, folder / 'input')
    paths = {key: inside(input_folder, folder / value)
             for key, value in [('audio', audio), ('transcript', transcript), ('outline', outline)]}
    if len(set(paths.values())) != 3 or not all(p.is_file() for p in paths.values()):
        raise ValueError('Provide three distinct existing input files: audio, transcript and outline')
    record = {key: p.relative_to(folder).as_posix() for key, p in paths.items()}
    extras = [inside(input_folder, folder / value) for value in supporting]
    if len(set(extras)) != len(extras) or set(extras) & set(paths.values()) or not all(p.is_file() for p in extras):
        raise ValueError('Supporting materials must be distinct existing input files')
    if extras:
        record['supporting'] = [p.relative_to(folder).as_posix() for p in extras]
    save(folder / 'inputs.json', record)
    return record


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='command', required=True)
    for name in ['init', 'inspect', 'sync-assets', 'status']:
        item = commands.add_parser(name)
        item.add_argument('slug')
        if name == 'inspect':
            item.add_argument('--audio', required=True, help='Narration path relative to episode')
            item.add_argument('--fps', type=float, default=30)
        if name == 'status':
            item.add_argument('--stage', choices=STAGES, required=True)
            item.add_argument('--note', required=True)
            item.add_argument('--next-action')
    item = commands.add_parser('validate-captions')
    item.add_argument('slug')
    item.add_argument('--captions', default='analysis/captions.json')
    item.add_argument('--transcript', required=True)
    item.add_argument('--audio', required=True)
    item = commands.add_parser('intake')
    item.add_argument('slug')
    item.add_argument('--audio', required=True)
    item.add_argument('--transcript', required=True)
    item.add_argument('--outline', required=True)
    item.add_argument('--supporting', action='append', default=[])
    item = commands.add_parser('ticket-check')
    item.add_argument('slug')
    item.add_argument('--full', action='store_true', help='Print the full validated queue on demand')
    item = commands.add_parser('ticket-status')
    item.add_argument('slug')
    item.add_argument('ticket')
    item.add_argument('--status', required=True, choices=['pending','in_progress','implemented','accepted','needs_review','blocked'])
    item.add_argument('--note', default='')
    item.add_argument('--evidence', action='append', default=[])
    item.add_argument('--retry', action='store_true')
    item.add_argument('--reopen', action='store_true')
    item = commands.add_parser('history')
    item.add_argument('--exclude', help='Exclude the current episode ID')
    item.add_argument('--query', help='Optional mechanism or issue keywords')
    args = parser.parse_args()
    if args.command == 'history':
        print(json.dumps(recent_history(args.exclude, args.query), ensure_ascii=False, indent=2))
        return
    folder = episode(args.slug)
    if args.command == 'init':
        folder.mkdir(parents=True, exist_ok=False)
        for part in ['input', 'assets/source', 'assets/derived', 'analysis', 'implementation/sequences', 'implementation/shared']:
            (folder / part).mkdir(parents=True)
        save(folder / 'production.json', {'stage': 'analysis', 'notes': [], 'approvals': []})
        (folder / 'production.md').write_text('# Production\n\nCurrent stage: analysis. No implementation or render approval.\n', encoding='utf-8')
        result = {'episode': args.slug, 'stage': 'analysis'}
    else:
        if not folder.is_dir():
            raise ValueError('Episode not found; create it with init first')
        if args.command == 'inspect':
            audio = inside(folder, folder / args.audio)
            result = {'audio': wav_metadata(audio, args.fps), 'files': [
                {'path': p.relative_to(folder).as_posix(), 'bytes': p.stat().st_size, 'sha256': digest(p)}
                for section in ['input', 'assets'] for p in files(folder / section)]}
            save(folder / 'analysis' / 'inventory.json', result)
        elif args.command == 'sync-assets':
            result = sync_assets(folder)
        elif args.command == 'intake':
            result = bind_inputs(folder, args.audio, args.transcript, args.outline, args.supporting)
        elif args.command == 'status':
            path = folder / 'production.json'
            result = json.loads(path.read_text(encoding='utf-8-sig'))
            update_status(result, args.stage, args.note, args.next_action)
            markdown = summary(result)  # Validate summary before writing canonical state.
            save(path, result)
            (folder / 'production.md').write_text(markdown, encoding='utf-8')
            result = {'episode': args.slug, 'stage': result['stage'], 'saved': True,
                      'nextAction': result.get('nextAction'), 'approvalCount': len(result.get('approvals', []))}
        elif args.command in {'ticket-check', 'ticket-status'}:
            path = folder / 'tickets.json'
            result = validate_queue(json.loads(path.read_text(encoding='utf-8-sig')))
            inventory = folder / 'analysis/inventory.json'
            if inventory.is_file():
                expected = json.loads(inventory.read_text(encoding='utf-8-sig'))['audio']['durationInFrames']
                if expected != result['durationInFrames']:
                    raise ValueError('Ticket duration differs from measured narration')
            if args.command == 'ticket-status':
                update_ticket(result, args.ticket, args.status, args.note, args.evidence, args.retry, args.reopen)
                save(path, result)
                result = compact_queue(result, args.ticket)
            elif not args.full:
                result = compact_queue(result)
        else:
            rows = json.loads(inside(folder, folder / args.captions).read_text(encoding='utf-8-sig'))
            transcript = inside(folder, folder / args.transcript).read_text(encoding='utf-8-sig')
            result = validate_captions(rows, wav_metadata(inside(folder, folder / args.audio), 30)['durationSeconds'], transcript)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, wave.Error) as error:
        print(f'ERROR: {error}', file=sys.stderr)
        sys.exit(1)
