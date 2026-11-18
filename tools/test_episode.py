import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import wave

import episode
from transcribe import align


def word(text=' Lo', start=0, end=500):
    return {'text': text, 'startMs': start, 'endMs': end, 'timestampMs': None, 'confidence': 0.9}


class MechanicalTools(unittest.TestCase):
    def test_audio_duration_is_rounded_up_without_trimming(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / 'voice.wav'
            with wave.open(str(path), 'wb') as audio:
                audio.setparams((1, 2, 44100, 0, 'NONE', 'not compressed'))
                audio.writeframes(b'\0\0' * 44101)
            before = episode.digest(path)
            self.assertEqual(episode.wav_metadata(path, 30)['durationInFrames'], 31)
            self.assertEqual(before, episode.digest(path))

    def test_caption_rejects_overlap_nan_and_mismatch(self):
        for rows in [[word(), word(' sadar', 490, 800)], [word(start=float('nan'))], [word(end=1001)]]:
            with self.assertRaises(ValueError):
                episode.validate_captions(rows, 1)
        with self.assertRaises(ValueError):
            episode.validate_captions([word()], 1, 'Berbeda')
        self.assertEqual(episode.validate_captions([word()], 1, 'Lo')['words'], 1)

    def test_paths_cannot_escape_and_assets_are_regular_copies(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            with patch.object(episode, 'ROOT', root):
                with self.assertRaises(ValueError):
                    episode.episode('../outside')
                folder = episode.episode('sample')
                source = folder / 'input/voice.wav'
                source.parent.mkdir(parents=True)
                source.write_bytes(b'original')
                self.assertEqual(episode.sync_assets(folder)['copied'], 1)
                target = root / 'public/episodes/sample/input/voice.wav'
                self.assertFalse(target.is_symlink())
                self.assertEqual(target.read_bytes(), b'original')
                self.assertEqual(episode.sync_assets(folder)['copied'], 0)
                source.write_bytes(b'new source')
                self.assertEqual(episode.sync_assets(folder)['copied'], 1)
                with self.assertRaises(ValueError):
                    episode.inside(folder, folder / '../../../escape')

    def test_asr_mismatch_is_marked_and_does_not_replace_transcript(self):
        words = [{'word': ' saldo', 'start': 0, 'end': 1, 'probability': .9}]
        rows, review = align(words, ['seratus', 'rupiah'], 1)
        self.assertEqual(''.join(r['text'] for r in rows).strip(), 'seratus rupiah')
        self.assertTrue(any(r['reason'] == 'Interpolated transcript mismatch' for r in review))
        self.assertTrue(all(row['confidence'] is None for row in rows))

    def test_progress_save_preserves_explicit_approval_data(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / 'production.json'
            data = {'stage': 'analysis', 'approvals': [], 'notes': []}
            episode.save(path, data)
            data['stage'] = 'sample-preview'
            episode.save(path, data)
            self.assertEqual(json.loads(path.read_text())['approvals'], [])

    def test_intake_records_three_roles_without_changing_sources(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp) / 'episode'
            (folder / 'input').mkdir(parents=True)
            paths = ['input/original.wav', 'input/original.txt', 'input/alur.md']
            for name in paths:
                (folder / name).write_bytes(b'source')
            result = episode.bind_inputs(folder, *paths)
            self.assertEqual(result['outline'], 'input/alur.md')
            self.assertTrue(all((folder / name).read_bytes() == b'source' for name in paths))
            with self.assertRaises(ValueError):
                episode.bind_inputs(folder, paths[0], paths[1], paths[1])

    def test_history_selects_latest_three_and_does_not_infer_likes(self):
        with tempfile.TemporaryDirectory() as temp, patch.object(episode, 'ROOT', Path(temp)):
            for i in range(1, 6):
                episode.save(Path(temp) / f'production-memory/episodes/ep-{i}/record.json',
                             {'sequence': i, 'episodeId': f'ep-{i}', 'findings': [
                                 {'status': 'reported_fixed', 'summary': 'Overlap corrected; no approval recorded'}]})
            records = episode.recent_history(exclude='ep-5')['episodes']
            self.assertEqual([r['episodeId'] for r in records], ['ep-4', 'ep-3', 'ep-2'])
            self.assertEqual(records[0]['findings'][0]['status'], 'reported_fixed')


if __name__ == '__main__':
    unittest.main()
