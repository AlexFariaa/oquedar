// Shopee, 30/12/2026 (API do portal de afiliados, pausas de 6 s; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Só anúncios com vendas, do mesmo produto e até 40% acima da Amazon. Links reaproveitados de outros posts mantêm preço e data.
// SKIN1004 ficou de fora (só vendedores que parecem de fora do país) e o kit Giovanna Baby também (embalagem diferente).
const H = '2026-12-30', n = (c, preco, verificado = H) => ({ url: 'https://s.shopee.com.br/' + c, preco, verificado });
module.exports = {
  B0GL4H337K: n('8VBfd2ww8x', 94.5, '2026-12-29'), B0BX8V5SDW: n('5AuhpsAt3y', 499, '2026-12-09'), B0DH2B5RD9: n('3qPhyb54Pu', 109.99, '2026-12-24'),
  B0GRD9844Q: n('5VY42Jd7vI', 299, '2026-12-29'), B000GAYQJ0: n('2LaWRczCLD', 189, '2026-12-09'), B0F2TPQGFD: n('20xdWwFeDA', 180, '2026-12-08'), B0FPNXM7TF: n('7KynYcCed5', 239, '2026-11-24'),
  B0091GATMI: n('9fNdolvsfP', 99.99), B076BPW77T: n('8poWpEz3MG', 251), B09FL6YR9L: n('8fV6cvzghF', 67.97),
};
