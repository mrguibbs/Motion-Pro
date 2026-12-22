#!/usr/bin/env node
// pro.mjs - make a Motion Pro video from a folder.
//
//   node pro.mjs check                    what this computer has and what is missing
//   node pro.mjs new my-video             create the folder with a starter video.json
//   node pro.mjs look  videos/my-video    a picture of every scene (fast, look before you render)
//   node pro.mjs draft videos/my-video    half-size video, for timing
//   node pro.mjs make  videos/my-video    the final video, with motion blur and sound
//
// The folder holds video.json plus your own clips, pictures, logo and music. Scenes and options: docs/SCENES.md
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { soundtrack } from './pro/sound.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url)), SIZES = { '9:16': [1080, 1920], '16:9': [1920, 1080], '1:1': [1080, 1080], '4:5': [1080, 1350] };
const die = (m) => { console.error('\n  ' + m + '\n'); process.exit(1); };
if (!process.env.CHROME_PATH && process.platform === 'win32') { const c = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean).map((d) => path.join(d, 'Google/Chrome/Application/chrome.exe')).find((p) => fs.existsSync(p)); if (c) process.env.CHROME_PATH = c; }
const run = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28 }); if (r.error?.code === 'ENOENT') die(`${cmd} is not installed. Run: node pro.mjs check`); if (r.status !== 0) die(`${path.basename(cmd)} failed.\n${(r.stderr || '').slice(-1500)}`); return r; };
const ff = (...a) => run('ffmpeg', ['-v', 'error', '-y', ...a]), probe = (f, ...a) => run('ffprobe', ['-v', 'error', ...a, '-of', 'csv=p=0', f]).stdout.trim();
const [cmd, target] = process.argv.slice(2);

if (cmd === 'check') check(); else if (cmd === 'new') create(); else if (['look', 'draft', 'make'].includes(cmd)) build(); else { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 11).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(cmd ? 1 : 0); }

function check() {
  const v = (c, a) => { const r = spawnSync(c, a, { encoding: 'utf8' }); return r.status === 0 ? (r.stdout || r.stderr).split('\n')[0].trim() : null; }, major = +process.versions.node.split('.')[0];
  const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => p && fs.existsSync(p));
  const rows = [['Node.js 22 or newer', major >= 22 && process.version, 'https://nodejs.org'], ['FFmpeg', v('ffmpeg', ['-version'])?.split(' ')[2], 'https://ffmpeg.org/download.html'], ['Google Chrome', chrome && 'found', 'https://www.google.com/chrome  (or set CHROME_PATH)']];
  console.log(''); rows.forEach(([n, ok, how]) => console.log(`  ${ok ? 'ok     ' : 'MISSING'}  ${n.padEnd(22)} ${ok || how}`)); const all = rows.every((r) => r[1]); console.log(all ? '\n  Ready. Next: node pro.mjs new my-video\n' : '\n  Install what is missing, then run this again.\n'); process.exit(all ? 0 : 1);
}

function create() {
  if (!target || !/^[\w-]+$/.test(target)) die('Give the video a simple name: node pro.mjs new my-video'); const d = process.cwd() === ROOT ? path.join(ROOT, 'videos', target) : path.resolve(target), rel = path.relative(process.cwd(), d); if (fs.existsSync(d)) die(`${rel} already exists.`);
  fs.mkdirSync(d, { recursive: true }); fs.copyFileSync(path.join(ROOT, 'examples/starter/video.json'), path.join(d, 'video.json')); console.log(`\n  Created ${rel}/video.json\n  Edit it (or ask Claude to), then use: look ${rel}\n`);
}

function build() {
  if (!target) die(`Which folder? For example: node pro.mjs ${cmd} videos/my-video`); const dir = path.resolve(target), file = path.join(dir, 'video.json'); if (!fs.existsSync(file)) die(`No video.json in ${target}`);
  let v; try { v = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { die(`video.json has a typo: ${e.message}`); } if (!Array.isArray(v.scenes) || !v.scenes.length) die('video.json needs at least one scene.');
  v.size = SIZES[v.format || '9:16'] || /^\d{3,4}x\d{3,4}$/.test(v.format) && v.format.split('x').map((n) => 2 * Math.round(n / 2)); if (!v.size) die(`Unknown format "${v.format}". Use ${Object.keys(SIZES).join(', ')}, or a size such as 1600x500.`); for (const c of Object.values(v.theme || {})) if (!/^#[0-9a-f]{6}$/i.test(c)) die(`Theme colours look like "#C8FF3D". Found "${c}".`); if (v.look && !['night', 'day'].includes(v.look)) die(`"look" is "night" or "day". Found "${v.look}".`);
  const NEED = { title: ['text'], flip: ['before', 'after'], number: ['value'], screen: ['file'], gallery: ['files'], list: ['items'], logo: ['file'], clip: ['file'], end: ['name'] }; v.scenes.forEach((s, i) => { if (!NEED[s.type]) die(`Scene ${i + 1}: unknown type "${s.type}". Use ${Object.keys(NEED).join(', ')}.`); for (const k of NEED[s.type]) if (s[k] === undefined) die(`Scene ${i + 1} (${s.type}) needs "${k}".`); if (s.type === 'number' && !Number.isFinite(Number(s.value))) die(`Scene ${i + 1}: "value" must be a plain number. Put symbols in "prefix" or "suffix".`); });
  const B = path.join(dir, 'build'), [W, H] = v.size; fs.mkdirSync(B, { recursive: true }); v.quality = cmd === 'make' ? 'full' : 'draft';
  const find = (f, i) => { const p = path.resolve(dir, f); if (!fs.existsSync(p)) die(`Scene ${i + 1}: I can't find ${f} in ${target}`); return p; };
  v.scenes.forEach((s, i) => {
    if (s.type === 'screen' || s.type === 'logo') { if (s.type === 'logo' && !/\.svg$/i.test(s.file)) die(`Scene ${i + 1}: the logo must be an SVG file.`); s.src = pathToFileURL(find(s.file, i)).href; } if (s.type === 'gallery') { if (!Array.isArray(s.files) || s.files.length < 2 || s.files.length > 6) die(`Scene ${i + 1}: a gallery needs 2 to 6 "files".`); s.srcs = s.files.map((f) => pathToFileURL(find(f, i)).href); }
    if (s.type !== 'clip') return; const src = find(s.file, i); s.start ??= 0; const len = parseFloat(probe(src, '-show_entries', 'format=duration')); s.seconds ??= Math.min(20, len - s.start); if (s.start + s.seconds > len + .05) die(`Scene ${i + 1}: ${s.file} is ${len.toFixed(1)} s long, but the scene asks for ${s.start}-${s.start + s.seconds} s.`); if (s.seconds < 1.5) die(`Scene ${i + 1}: a clip needs at least 1.5 seconds.`);
    // your clip becomes frames, so every render is identical. One extra second lets it keep playing while the camera leaves
    const key = [fs.statSync(src).mtimeMs, src, s.start, s.seconds, s.focus, W, H].join('|'), out = path.join(B, `clip${i + 1}`), mark = path.join(out, 'key.txt'); if (!fs.existsSync(mark) || fs.readFileSync(mark, 'utf8') !== key) { console.log(`  reading ${s.file}`); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out); const fx = Math.min(1, Math.max(0, s.focus ?? .5)); ff('-ss', String(s.start), '-t', String(s.seconds + 1), '-i', src, '-vf', `fps=30,scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}:(iw-ow)*${fx}:(ih-oh)/2`, '-q:v', '2', path.join(out, '%05d.jpg')); fs.writeFileSync(mark, key); }
    s.frames = pathToFileURL(out).href; s.count = fs.readdirSync(out).filter((f) => f.endsWith('.jpg')).length; });
  const u = (p) => pathToFileURL(path.join(ROOT, p)).href, html = path.join(B, 'index.html');
  fs.writeFileSync(html, `<!doctype html><html lang="${v.lang || 'en'}"><meta charset="utf-8"><title>${path.basename(dir)}</title><link rel="stylesheet" href="${u('pro/page.css')}"><style>:root{--accent:${v.theme?.accent || '#C8FF3D'}}</style>\n<script type="importmap">{"imports":{"three":"${u('vendor/three/three.module.js')}"}}</script>\n<body><div id="main" data-composition-id="main" data-width="${W}" data-height="${H}" style="width:${W}px;height:${H}px"><canvas id="gl" width="${W}" height="${H}"></canvas><div id="shade"></div><div id="caps"></div></div>\n<script>window.VIDEO = ${JSON.stringify(v).replace(/</g, '\\u003c')}; window.__ready = new Promise((ok, no) => { addEventListener('error', (e) => no(new Error(e.message || 'a script did not load'))); import('${u('pro/motion.js')}').then(() => window.__ready).then(ok, no); });</script></body></html>\n`);
  const render = (...a) => { const r = spawnSync(process.execPath, [path.join(ROOT, 'engine/render.mjs'), html, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }), bad = (r.stderr + r.stdout).split('\n').filter((l) => /exception|console\.error|image failed|^error:/.test(l)); if (r.status !== 0 || bad.length) die('The page reported a problem:\n  ' + (bad.length ? bad.slice(0, 4).join('\n  ') : r.stderr.slice(-800))); return r; };
  if (cmd === 'look') { const L = path.join(dir, 'look'), P = path.join(B, 'probe'); render('--still', '0', P); const cuts = [0, ...JSON.parse(fs.readFileSync(path.join(P, 'events.json'), 'utf8')).filter((e) => e.type === 'cut').map((e) => e.t)], end = +/duration=([\d.]+)/.exec(render('--still', '0', P).stderr)[1]; fs.rmSync(L, { recursive: true, force: true }); render('--still', cuts.map((c, i) => (c + ((cuts[i + 1] ?? end) - c) * .86).toFixed(2)).join(','), L);
    const st = fs.readdirSync(L).filter((f) => /^still_/.test(f)).sort((a, b) => parseFloat(a.slice(6)) - parseFloat(b.slice(6))), inp = st.flatMap((f) => ['-i', path.join(L, f)]), h = H > W ? 640 : 360; ff(...inp, '-filter_complex', st.map((_, i) => `[${i}]scale=-2:${h}[s${i}]`).join(';') + ';' + st.map((_, i) => `[s${i}]`).join('') + (st.length > 1 ? `hstack=inputs=${st.length}` : 'null'), '-frames:v', '1', path.join(L, 'sheet.jpg')); console.log(`\n  Look at ${path.relative(process.cwd(), path.join(L, 'sheet.jpg'))}\n`); return; }
  const draft = cmd === 'draft', out = path.join(dir, draft ? 'draft.mp4' : 'final.mp4'), silent = path.join(B, 'silent.mp4'); console.log('  rendering (a few minutes for a 15 second video)'); render(silent, ...(draft ? ['--scale', '0.5', '--crf', '24'] : ['--crf', '17']));
  const events = JSON.parse(fs.readFileSync(silent + '.events.json', 'utf8')), cuts = [0, ...events.filter((e) => e.type === 'cut').map((e) => e.t)], secs = parseFloat(probe(silent, '-show_entries', 'format=duration')), fxw = path.join(B, 'effects.wav'); soundtrack(events, secs, fxw);
  const inputs = ['-i', silent, '-i', fxw], voices = []; let chain = '', n = 2; v.scenes.forEach((s, i) => { if (s.type !== 'clip' || s.mute) return; const src = path.resolve(dir, s.file); if (!probe(src, '-select_streams', 'a', '-show_entries', 'stream=index')) return; inputs.push('-ss', String(s.start), '-t', String(s.seconds), '-i', src); chain += `[${n}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2,aresample=48000,afade=t=out:st=${Math.max(0, s.seconds - .12)}:d=0.12,adelay=${Math.round(cuts[i] * 1000)}:all=1[v${n}];`; voices.push(`[v${n}]`); n++; });
  const mix = ['[fx]']; chain += `[1:a]volume=${voices.length ? .4 : v.effects ?? 1}[fx];`; let bed = false; if (v.music) { const m = path.resolve(dir, v.music); if (!fs.existsSync(m)) die(`I can't find ${v.music} in ${target}`); inputs.push('-stream_loop', '-1', '-i', m); chain += `[${n}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=${voices.length ? -29 : -18}:TP=-3,aresample=48000,atrim=0:${secs},afade=t=out:st=${Math.max(0, secs - .6)}:d=0.6[mu];`; mix.push('[mu]'); bed = true; } mix.push(...voices);
  const master = voices.length || bed ? ',loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000' : ''; chain += `${mix.join('')}amix=inputs=${mix.length}:duration=longest:normalize=0,atrim=0:${secs},apad=whole_dur=${secs}${master},alimiter=limit=0.84:level=0[a]`;
  ff(...inputs, '-filter_complex', chain, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(secs), '-movflags', '+faststart', out); console.log(`\n  Done: ${path.relative(process.cwd(), out)}  (${secs.toFixed(1)} s)\n`);
}
