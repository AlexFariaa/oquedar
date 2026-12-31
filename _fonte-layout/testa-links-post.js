// Testa os links de um ou mais posts antes de publicar: Amazon, Mercado Livre, Shopee, links internos e fotos.
// Uso: node _fonte-layout/testa-links-post.js <slug> [<slug>...] [--sem-amazon | --so-amazon]   (até 2 posts por vez, cerca de 1 min)
// Não abre navegador, não altera nada. "nao li" = a loja não respondeu direito: conferir à mão, não é prova de link quebrado.
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
const args = process.argv.slice(2), semAmz = args.includes('--sem-amazon'), soAmz = args.includes('--so-amazon');
// A Amazon barra o fetch do Node, mas responde ao curl.
const curl = u => new Promise((ok, no) => require('child_process').execFile('curl', ['-sL', '-m', '25', '-A', UA, '-w', '\n@@%{http_code}', u], { maxBuffer: 2e7 }, (e, o) => o ? ok({ status: +o.split('@@').pop(), h: o }) : no(e)));
const slugs = args.filter(a => !a.startsWith('--'));
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const pega = (u, o = {}) => fetch(u, { headers: { 'user-agent': o.ua || UA }, redirect: o.redirect || 'follow', signal: AbortSignal.timeout(20000) });
const testes = {
  async amazon(u) {
    if (!u.includes('tag=oquedar09-20')) return 'SEM A TAG oquedar09-20';
    // Abre sem a tag: com ela, cada teste conta como clique na conta de afiliada.
    const s = new URL(u); s.searchParams.delete('tag');
    const r = await curl(s.href), h = r.h; if (r.status === 404) return 'QUEBRADO 404';
    if (!h.includes('productTitle')) return 'nao li (' + r.status + ')';
    if (/id="(add-to-cart-button|buy-now-button)"/.test(h)) return 'ok';
    if (/id="outOfStock"|N(ã|&atilde;)o dispon(í|&iacute;)vel/.test(h)) return 'ESGOTADO';
    return 'sem botao de compra direto';
  },
  async ml(u) {
    const r = await pega(u, { ua: 'Mozilla/5.0' }); r.body && r.body.cancel();
    return !r.ok ? 'nao li (' + r.status + ')' : r.url.split('?')[0].endsWith('/lists') ? 'QUEBRADO: sem produto' : 'ok';
  },
  async shopee(u) {
    const r = await pega(u, { redirect: 'manual' }); r.body && r.body.cancel();
    const d = decodeURIComponent(r.headers.get('location') || '');
    if (!d) return 'QUEBRADO: nao redireciona (' + r.status + ')';
    if (!d.includes('an_18314191071')) return 'SEM O CODIGO DE AFILIADA';
    return /\/\d+\/\d+|i\.\d+\.\d+/.test(d) ? 'ok' : 'QUEBRADO: nao leva a um produto';
  },
  async interno(u) { const r = await pega(u); r.body && r.body.cancel(); return r.ok ? 'ok' : 'QUEBRADO ' + r.status; }
};
(async () => {
  const L = [], agenda = {};
  for (const d of fs.readdirSync(path.join(raiz, 'conteudo/posts'))) {
    const f = path.join(raiz, 'conteudo/posts', d, 'post.json');
    if (fs.existsSync(f)) { const p = JSON.parse(fs.readFileSync(f, 'utf8')); agenda[p.slug || d] = p; }
  }
  for (const s of slugs) {
    const p = agenda[s]; if (!p) { console.log('nao achei o post ' + s); process.exitCode = 1; continue; }
    if (p.status !== 'agendado' && p.status !== 'publicado') console.log(`ATENCAO | ${s} | status: ${p.status}`);
    for (const x of p.produtos) {
      if (!soAmz && x.img && !fs.existsSync(path.join(raiz, x.img))) console.log(`FOTO FALTANDO | ${s} | ${x.nome} | ${x.img}`);
      for (const [loja, v] of Object.entries(x.lojas || {})) if (v && v.url && testes[loja] && (loja === 'amazon' ? !semAmz : !soAmz)) L.push({ s, n: x.nome, loja, u: v.url });
    }
    if (soAmz) continue;
    if (p.capa && !fs.existsSync(path.join(raiz, p.capa.src))) console.log(`CAPA FALTANDO | ${s} | ${p.capa.src}`);
    const ligados = (p.links || []).map(l => '/' + String(l[1]).replace(/^\/|\/$|\.html$/g, '') + '/');
    const arqTexto = ['artigo.md', 'texto.txt'].map(a => path.join(raiz, 'conteudo/posts', s, a)).find(a => fs.existsSync(a));
    const md = fs.readFileSync(arqTexto, 'utf8') + JSON.stringify(p);
    const int = new Set([...md.matchAll(/(?:\]\(|href=\\?["'])(?:https:\/\/oquedar\.com)?(\/[a-z0-9-]+\/)/g)].map(m => m[1]).concat(ligados));
    for (const i of int) {
      const alvo = agenda[i.slice(1, -1)];
      if (alvo && alvo.publicar && new Date(alvo.publicar) > new Date()) {
        if (!(new Date(alvo.publicar) <= new Date(p.publicar))) console.log(`LINK INTERNO PARA POST QUE SAI DEPOIS | ${s} | ${i}`);
      } else L.push({ s, n: i, loja: 'interno', u: 'https://oquedar.com' + i });
    }
  }
  const lim = { amazon: 4, ml: 6, shopee: 3, interno: 4 };
  const roda = async (itens, n) => { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < itens.length) { const x = itens[i++]; try { x.r = await testes[x.loja](x.u); } catch (e) { x.r = 'nao li (' + e.name + ')'; } } })); };
  await Promise.all(Object.keys(lim).map(async k => {
    const t = L.filter(x => x.loja === k); await roda(t, lim[k]);
    await roda(t.filter(x => x.r !== 'ok'), 2);
  }));
  for (const s of slugs) console.log(s + ': ' + Object.keys(lim).map(k => { const t = L.filter(x => x.s === s && x.loja === k); return `${k} ${t.filter(x => x.r === 'ok').length}/${t.length}`; }).join(' · '));
  for (const x of L) if (x.r !== 'ok') console.log(`${x.r} | ${x.s} | ${x.loja} | ${x.n} | ${x.u}`);
})();
