// Перевірка: битих внутрішніх посилань, зображень, відсутніх alt, дублікатів id, h1.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
const root = resolve('docs');
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(root);
let problems = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const rel = f.slice(root.length);
  const base = rel.endsWith('404.html') ? root : dirname(f);
  const refs = [...html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]);
  const srcsets = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const u of [...refs, ...srcsets]) {
    if (/^(https?:|mailto:|tel:|data:|about:)/.test(u) || u.includes("'")) continue;
    let p = resolve(base, u.split('#')[0].split('?')[0]);
    if (u.endsWith('/') || existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { console.log(`✗ ${rel}: broken ${u}`); problems++; }
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) { console.log(`✗ ${rel}: duplicate ids ${[...new Set(dup)].join(', ')}`); problems++; }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) { console.log(`✗ ${rel}: ${h1} h1`); problems++; }
  const noAlt = (html.match(/<img(?![^>]*\salt=)[^>]*>/g) || []).length;
  if (noAlt) { console.log(`✗ ${rel}: ${noAlt} img without alt`); problems++; }
  for (const id of [...html.matchAll(/aria-(?:labelledby|controls)="([^"]+)"/g)].map((m) => m[1])) {
    if (!ids.includes(id)) { console.log(`✗ ${rel}: aria ref to missing #${id}`); problems++; }
  }
}
console.log(problems ? `${problems} problem(s) in ${files.length} files` : `✓ ${files.length} files OK`);
process.exit(problems ? 1 : 0);
