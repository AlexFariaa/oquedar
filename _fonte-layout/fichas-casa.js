// Junta os dados da Amazon (09/12/2026) dos 40 itens do post em pesquisa-casa-fichas.json {asin:{p,r,v,i}}.
const fs = require('fs');
const base = 'C:/Users/annag/AppData/Local/Temp/claude/s/718156480950/scratchpad/casa/';
const R = require(base + 'R.json'), R2 = {}, F = require(base + 'fichas.json');
const all = {}; for (const rs of Object.values(R)) for (const x of rs) if (!all[x.a] || (x.p && !all[x.a].p)) all[x.a] = x;
const cand = require('./pesquisa-casa-candidatos.json').itens;
const corte = new Set('B07D1LF89D B0BZBJ17LT B0GM1LBGBY B08XMPRKBX B088CN19MR B08LRMDTJ3 B0FVBBW9X9 B0BHY42742 B08L5M5V6H B0C8P9Q9P5 B08CPW5BR2'.split(' '));
const out = {};
for (const c of cand) {
  if (corte.has(c.asin)) continue;
  const f = F[c.asin], x = all[c.asin];
  const p = f ? f.p : x.p, i = f ? f.i : x.i;
  const r = f ? (f.r ? f.r.replace(' de 5 estrelas', '') : null) : x.r, v = f ? (f.v ? f.v.replace(/\D/g, '') : '') : x.v;
  out[c.asin] = { p: p.replace(/\s/g, ''), r, v, i };
}
fs.writeFileSync(__dirname + '/pesquisa-casa-fichas.json', JSON.stringify(out, null, 1));
console.log(Object.keys(out).length);
