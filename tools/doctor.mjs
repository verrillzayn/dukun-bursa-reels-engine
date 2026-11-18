import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const checks = Object.fromEntries(['node', 'bun', 'python', 'ffmpeg', 'pdftoppm', 'tesseract'].map(cmd => [cmd, spawnSync(cmd, ['--version'], {stdio: 'ignore', cwd: root}).error?.code !== 'ENOENT']));
checks.localPython = existsSync(new URL(process.platform === 'win32' ? '../.venv/Scripts/python.exe' : '../.venv/bin/python', import.meta.url));
console.log(JSON.stringify({checks, note: 'Studio needs Node/Bun. Python/FFmpeg/Poppler/Tesseract are task-specific; see docs/setup.md.'}, null, 2));
