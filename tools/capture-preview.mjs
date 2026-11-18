import {openBrowser} from '@remotion/renderer';
import {mkdir, writeFile} from 'node:fs/promises';
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const {values} = parseArgs({options: {
  url: {type: 'string'}, id: {type: 'string'}, frames: {type: 'string'}, duration: {type: 'string'},
  out: {type: 'string', default: '.cache/preview'},
}});
if (!values.url || !values.id || !values.frames || !values.duration) throw new Error('Required: --url <Studio URL> --id <composition> --frames 0,15 --duration <frame count>');
const url = new URL(values.url);
if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || !['http:', 'https:'].includes(url.protocol)) throw new Error('Use a local running Studio URL');
const duration = Number(values.duration);
const frames = values.frames.split(',').map(Number);
if (!Number.isInteger(duration) || duration <= 0 || frames.some(f => !Number.isInteger(f) || f < 0 || f >= duration)) throw new Error('Frames must be integers inside the composition');
const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.resolve(root, values.out);
if (path.relative(root, out).startsWith('..') || path.isAbsolute(path.relative(root, out))) throw new Error('Output must be inside this project');
await mkdir(out, {recursive: true});
url.pathname = '/' + encodeURIComponent(values.id);
const browser = await openBrowser('chrome');
try {
  const page = await browser.newPage({context: () => null, logLevel: 'error', indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {}});
  await page.setViewport({width: 1500, height: 1200, deviceScaleFactor: 1});
  await page.goto({url: url.href, timeout: 30000});
  let ready = false;
  for (let i = 0; i < 100; i++) {
    ready = await page.evaluate(() => typeof window.remotion_setFrame === 'function');
    if (ready) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (!ready) throw new Error('Studio seek API unavailable. Check URL, version and composition.');
  const results = [];
  for (const frame of frames) {
    await page.evaluate(({frame, id}) => window.remotion_setFrame(frame, id, 0), {frame, id: values.id});
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    await new Promise(resolve => setTimeout(resolve, 250));
    const missing = await page.evaluate(() => [...document.images].filter(img => !img.complete || !img.naturalWidth).map(img => img.src));
    if (missing.length) throw new Error('Missing preview images: ' + missing.join(', '));
    // Version-pinned Studio adapter. Whole viewport keeps Studio context and supports any aspect ratio.
    const shot = await page._client().send('Page.captureScreenshot', {format: 'png'});
    await writeFile(path.join(out, `frame-${frame}.png`), Buffer.from(shot.value.data, 'base64'));
    results.push({frame, missingImages: missing});
  }
  await writeFile(path.join(out, 'check.json'), JSON.stringify({id: values.id, results, note: 'Studio viewport captures only; no video export or speech-sync verification'}, null, 2));
  console.log(`Saved ${results.length} Studio frame captures to ${path.relative(root, out)}`);
} finally {await browser.close({silent: true});}
