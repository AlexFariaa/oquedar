// Junta os dados da Amazon (09/12/2026) dos 39 candidatos em pesquisa-mulheres-fichas.json {asin:{p,r,v,i}}.
const fs = require('fs'), num = require('./num-preco.js');
const base = 'C:/Users/annag/AppData/Local/Temp/claude/s/109336149891/scratchpad/mulheres/';
const R = require(base + 'R.json'), F = require(base + 'fichas.json');
const C = require('./pesquisa-mulheres-candidatos.json').itens;
const all = {}; for (const rs of Object.values(R)) for (const x of rs) if (!all[x.a] || (x.p && !all[x.a].p)) all[x.a] = x;
const PRECO = { B08DS5873T: '69,90', B0HC32R94X: '90,00', B0BRR5LRT3: '24,40' };
const out = {};
for (const c of C) {
  const x = all[c.asin], f = F[c.asin];
  if (x) out[c.asin] = { p: x.p.replace(/\s/g, ''), r: x.r, v: x.v, i: x.i };
  else out[c.asin] = { p: 'R$' + (PRECO[c.asin] || f.p.replace('R$', '')), r: (f.r || '').replace(' de 5 estrelas', ''), v: (f.v || '').replace(/\D/g, ''), i: f.i };
  if (!out[c.asin].p || out[c.asin].p === 'R$') throw new Error('sem preço ' + c.asin);
}
fs.writeFileSync(__dirname + '/pesquisa-mulheres-fichas.json', JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, Object.entries(out).map(([a, d]) => a + ' ' + num(d.p) + ' ' + d.r + ' ' + d.v).join('\n'));
