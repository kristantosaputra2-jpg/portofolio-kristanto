// Pemeriksaan cepat: sintaks semua file JS + format file data JSON.
import {readdir, readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
let count = 0;
async function walk(dir) {
  for (const ent of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) await walk(p);
    else if (/\.(m?js)$/.test(p)) { const r = spawnSync(process.execPath, ['--check', p], {encoding: 'utf8'}); if (r.status) throw new Error(r.stderr); count++; }
  }
}
await walk('public'); await walk('scripts');
const id = JSON.parse(await readFile('public/content/portfolio.id.json', 'utf8'));
const en = JSON.parse(await readFile('public/content/portfolio.en.json', 'utf8'));
const keys = o => Object.keys(o).sort().join(',');
if (keys(id) !== keys(en)) throw new Error('portfolio.id.json dan portfolio.en.json punya bagian yang berbeda.');
const tpl = JSON.parse(await readFile('public/karya/template.json', 'utf8'));
if (!Array.isArray(tpl)) throw new Error('karya/template.json harus berupa daftar [ ... ].');
tpl.forEach((t, i) => { for (const k of ['title', 'thumbnail', 'description', 'preview']) if (!t[k]) throw new Error(`Template #${i + 1} belum mengisi "${k}".`); });
console.log(`${count} file JavaScript lulus pemeriksaan sintaks; data portofolio (ID & EN) dan ${tpl.length} template valid.`);
