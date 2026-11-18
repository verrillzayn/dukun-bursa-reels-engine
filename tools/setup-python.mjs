import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const choices = process.env.PYTHON ? [[process.env.PYTHON]] : process.platform === 'win32' ? [['py', '-3'], ['python']] : [['python3'], ['python']];
const chosen = choices.find(([cmd, ...args]) => spawnSync(cmd, [...args, '-c', 'import sys; assert sys.version_info >= (3,11)'], {stdio: 'ignore'}).status === 0);
if (!chosen) throw new Error('Install Python 3.11+ or set PYTHON to its executable');
function run(cmd, args) {
  const result = spawnSync(cmd, args, {cwd: root, stdio: 'inherit'});
  if (result.status !== 0) throw new Error(result.error?.message ?? `${cmd} failed with ${result.status}`);
}
const executable = path.join(root, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
if (!existsSync(executable)) run(chosen[0], [...chosen.slice(1), '-m', 'venv', '.venv']);
run(executable, ['-m', 'pip', 'install', '-r', 'requirements.txt']);
console.log('Python ready. Use this project’s .venv interpreter; no activation required.');
