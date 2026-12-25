// Testa os links do Mercado Livre de todos os posts. Link sem produto termina em /lists.
// Uso: node _fonte-layout/testa-links-ml.js   (cerca de 1 min)
const fs = require('fs'), L = [];
for (const d of fs.readdirSync('conteudo/posts')) {
  const f = `conteudo/posts/${d}/post.json`;
  if (!fs.existsSync(f)) continue;
  (function v(o, nome) {
    if (!o || typeof o !== 'object') return;
    const n = o.nome || nome;
    if (o.ml && o.ml.url) L.push({ d, n, k: o.ml.url });
    for (const x of Object.values(o)) v(x, n);
  })(JSON.parse(fs.readFileSync(f, 'utf8')), '');
}
const ir = async k => {
  try {
    const r = await fetch(k, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(15000) });
    if (r.body) r.body.cancel();
    const u = r.url.split('?')[0];
    return !r.ok ? 'erro ' + r.status : u.endsWith('/lists') ? 'sem produto' : 'ok';
  } catch (e) { return 'erro ' + e.name; }
};
const lote = async (ks, n) => {
  const R = {}; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < ks.length) { const k = ks[i++]; R[k] = await ir(k); } }));
  return R;
};
(async () => {
  const u = [...new Set(L.map(x => x.k))], R = await lote(u, 8);
  const ruins = u.filter(k => R[k] !== 'ok'), R2 = await lote(ruins, 3);
  console.log(`${u.length} links testados, ${ruins.filter(k => R2[k] !== 'ok').length} com problema (testados 2 vezes)`);
  for (const x of L) if (R2[x.k] && R2[x.k] !== 'ok') console.log(`${R2[x.k]} | ${x.d} | ${x.n} | ${x.k}`);
})();
