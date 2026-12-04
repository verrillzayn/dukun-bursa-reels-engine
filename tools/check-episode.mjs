import {spawnSync} from 'node:child_process';
import {existsSync, mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const slug = process.argv[2];
if (!slug || !/^[a-z0-9][a-z0-9_-]*$/.test(slug)) throw new Error('Usage: bun run check:episode <slug>');
const implementation = `episodes/${slug}/implementation`;
if (!existsSync(path.join(root, implementation))) throw new Error('Episode implementation not found');
const temp = mkdtempSync(path.join(root, '.episode-check-'));
const config = path.join(temp, 'tsconfig.json');
const run = (entry, args) => {
  const r = spawnSync(process.execPath, [path.join(root, entry), ...args], {cwd:root, stdio:'inherit'});
  if (r.error) throw r.error;
  return r.status ?? 1;
};
try {
  writeFileSync(config, JSON.stringify({extends:'../tsconfig.json',include:[`../${implementation}/**/*.ts`,`../${implementation}/**/*.tsx`,'../src/primitives/**/*.ts','../src/primitives/**/*.tsx']}));
  const lint = run('node_modules/eslint/bin/eslint.js',[implementation,'src/primitives']);
  const type = run('node_modules/typescript/bin/tsc',['--noEmit','-p',config]);
  process.exitCode = lint || type;
} finally {rmSync(temp,{recursive:true,force:true});}
