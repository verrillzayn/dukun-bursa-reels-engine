"""Local ASR plus transcript matching. Produces candidates and review flags, not verified sync."""
import argparse
from difflib import SequenceMatcher
import json
import re
import sys

from episode import episode, inside, save, validate_captions, wav_metadata


def normalize(text):
    return re.sub(r'[^\w]', '', text.casefold())


def align(words, tokens, duration):
    if not words or not tokens:
        raise ValueError('ASR words and supplied transcript must be nonempty')
    captions, review = [], []
    matcher = SequenceMatcher(None, [normalize(w['word']) for w in words],
                              [normalize(t) for t in tokens], autojunk=False)
    for tag, a, b, c, d in matcher.get_opcodes():
        if tag == 'delete':
            review.append({'reason': 'ASR-only words', 'asr': [w['word'] for w in words[a:b]]})
            continue
        if tag == 'equal':
            rows = [(token, word['start'], word['end'], word['probability'])
                    for token, word in zip(tokens[c:d], words[a:b])]
        else:
            start = words[a]['start'] if a < len(words) else words[-1]['end']
            end = words[b - 1]['end'] if b > a else (words[a]['start'] if a < len(words) else duration)
            if b == a:
                start = words[a - 1]['end'] if a else 0
            if end <= start:
                raise ValueError(f'No measured interval for transcript words {c}:{d}; raw ASR saved, manual timing needed')
            weights = [max(1, len(normalize(t))) for t in tokens[c:d]]
            cursor = start
            rows = []
            for token, weight in zip(tokens[c:d], weights):
                finish = cursor + (end - start) * weight / sum(weights)
                rows.append((token, cursor, finish, None))
                cursor = finish
            review.append({'reason': 'Interpolated transcript mismatch', 'words': tokens[c:d],
                           'startMs': round(start * 1000), 'endMs': round(end * 1000)})
        for token, start, end, confidence in rows:
            row = {'text': ' ' + token, 'startMs': round(start * 1000), 'endMs': round(end * 1000),
                   'timestampMs': None, 'confidence': confidence}
            captions.append(row)
            if confidence is None or confidence < 0.75 or re.search(r'\d', token) or token.isupper():
                review.append({'reason': 'Check name/number/confidence', 'text': token, 'startMs': row['startMs']})
    validate_captions(captions, duration, ' '.join(tokens))
    return captions, review


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('slug')
    parser.add_argument('--audio', required=True)
    parser.add_argument('--transcript', required=True)
    parser.add_argument('--model', default='base')
    parser.add_argument('--language', default='id')
    parser.add_argument('--local-only', action='store_true')
    args = parser.parse_args()
    folder = episode(args.slug)
    audio = inside(folder, folder / args.audio)
    text = inside(folder, folder / args.transcript).read_text(encoding='utf-8-sig')
    metadata = wav_metadata(audio, 30)
    try:
        from faster_whisper import WhisperModel
    except ImportError as error:
        raise ValueError('Use this project’s .venv Python after bun run setup:python') from error
    model = WhisperModel(args.model, device='cpu', compute_type='int8', local_files_only=args.local_only)
    segments, _ = model.transcribe(str(audio), language=args.language, word_timestamps=True)
    raw = [{'start': w.start, 'end': w.end, 'word': w.word, 'probability': w.probability}
           for segment in segments for w in (segment.words or [])]
    save(folder / 'analysis/asr-raw.json', raw)
    captions, review = align(raw, text.split(), metadata['durationSeconds'])
    save(folder / 'analysis/captions.json', captions)
    save(folder / 'analysis/caption-review.json', {'model': args.model, 'method': 'ASR matched + interpolated',
         'verifiedSpeechSync': False, 'review': review})
    print(json.dumps({'words': len(captions), 'reviewFlags': len(review), 'sourceAudioUnchanged': True}))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError) as error:
        print(f'ERROR: {error}', file=sys.stderr)
        sys.exit(1)
