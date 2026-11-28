// NusaStat v3 hand-in program (Node 22, standard library only).
// The deliverable site lives in app/ as plain static files; this program checks it against the
// gate caps, copies app/ + screenshots/ into the output directory, and writes dossier.json with
// the vendored builder. Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';
const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const CAPS = { shots: 4, shotBytes: 262144, appFiles: 993, appBytes: 16777216, dossierText: 163840 };
function collect(dir) { const out = []; const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const f = join(d, e.name); if (e.isDirectory()) walk(f); else if (e.isFile()) out.push(f); } }; walk(dir); return out.sort(); }
function checkEntry() {
  const issues = [];
  const appDir = join(rootDir, 'app'), shotsDir = join(rootDir, 'screenshots');
  if (!existsSync(join(appDir, 'index.html'))) issues.push('app/index.html missing');
  const files = collect(appDir); const bytes = files.reduce((s, f) => s + statSync(f).size, 0);
  if (files.length > CAPS.appFiles) issues.push(`app file count ${files.length} exceeds ${CAPS.appFiles}`);
  if (bytes > CAPS.appBytes) issues.push(`app size ${bytes} exceeds ${CAPS.appBytes}`);
  const shots = existsSync(shotsDir) ? collect(shotsDir).filter(f => /\.(png|jpe?g)$/i.test(f)) : [];
  if (shots.length < 3 || shots.length > CAPS.shots) issues.push(`screenshot count ${shots.length} outside 3..${CAPS.shots}`);
  for (const s of shots) if (statSync(s).size > CAPS.shotBytes) issues.push(`${relative(rootDir, s)} exceeds ${CAPS.shotBytes} bytes`);
  if (issues.length) throw new Error('Hand-in refused:\n- ' + issues.join('\n- '));
  return { files: files.length, bytes, shots: shots.length };
}
const summary = checkEntry();
mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
cpSync(join(rootDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, { text_max_bytes: CAPS.dossierText, screenshots: { max: CAPS.shots, max_bytes: CAPS.shotBytes }, app_max_files: CAPS.appFiles, app_max_bytes: CAPS.appBytes }));
console.log(`NusaStat v3 handed in: ${summary.files} app files (${summary.bytes} bytes), ${summary.shots} screenshots -> ${outputDir}`);
