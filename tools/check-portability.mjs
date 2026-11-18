import {lstatSync, readdirSync, readFileSync, existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const errors = [];
const skip = new Set(['node_modules', '.venv', '.git', '__pycache__', '.cache', 'out', 'build']);
function walk(folder) {
  for (const name of readdirSync(folder)) {
    if (skip.has(name)) continue;
    const file = path.join(folder, name);
    const stat = lstatSync(file);
    const rel = path.relative(root, file);
    if (stat.isSymbolicLink()) {errors.push(`${rel}: symbolic link`); continue;}
    if (stat.isDirectory()) {walk(file); continue;}
    if (!/\.(?:tsx?|mjs|py|json|md)$/.test(file)) continue;
    const text = readFileSync(file, 'utf8');
    if (/\.(tsx?|mjs)$/.test(file)) {
      for (const match of text.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g)) {
        const target = path.resolve(path.dirname(file), match[1]);
        if (path.relative(root, target).startsWith('..')) errors.push(`${rel}: external relative import ${match[1]}`);
      }
    }
    // Check authored navigation, not illustrative paths inside upstream examples.
    if (rel === 'README.md' || rel === 'AGENTS.md' || rel.startsWith('docs' + path.sep) ||
        rel.startsWith(path.join('.agents', 'skills', 'dukun-bursa-production')) ||
        rel.startsWith('production-memory' + path.sep) || rel === path.join('research', 'index.md')) {
      const prose = text.replace(/```[\s\S]*?```/g, '');
      for (const match of prose.matchAll(/\]\(([^)]+)\)/g)) {
        const target = match[1].split('#')[0];
        if (!target || /^[a-z]+:/i.test(target)) continue;
        const resolved = path.resolve(path.dirname(file), target);
        if (path.relative(root, resolved).startsWith('..') || !existsSync(resolved)) errors.push(`${rel}: broken/nonlocal link ${target}`);
      }
    }
  }
}
walk(root);
if (errors.length) {console.error(errors.join('\n')); process.exitCode = 1;}
else console.log('PASS: no symlinks, escaping relative imports, or broken authored local navigation');
