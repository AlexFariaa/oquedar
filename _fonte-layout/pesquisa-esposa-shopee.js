// Shopee, 09/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// 9: anúncio "Yara Rosa" 100 ml (o Yara original, frasco rosa; o oficial custa R$ 342). 29: Essenza Mini C30 da loja oficial Nespresso, vem com kit de cápsulas.
// Sem Shopee: 1, 2, 3, 4, 5, 11, 21 (genéricos sem marca, modelo não confirmável); 6 LUMAI Bali, 13 Suhctuptx, 14 Bare Vanilla mini duo, 17 SAPJON, 18 Kipling Parac, 24 Calvin Klein Lucy, 25 Kendal, 28 KNQZE, 33 Swarovski Subtle (nenhum anúncio); 8 prancha Philips (só a Essential ThermoProtect, 1 venda, modelo não confirmado); 15 LEGO 10311 (só imitações a R$ 130 ou original sem vendas); 16 Natura Essencial Exclusivo (só o Exclusivo Floral ou kits com outro conteúdo); 19 LEGO 10313 (R$ 528, sem vendas); 26 Ray-Ban Erika (a partir de R$ 622, cor não confirmada, quase sem vendas); 27 My Way (tamanho não confirmado; 30 ml a R$ 400 com 1 venda); 32 pijama Victoria's Secret (outros modelos); 34 Kindle (só o Kindle 2024, geração anterior); 35 Michael Kors Pyper (só outro modelo, MK4339).
// Acima da Amazon: Fit3 R$ 280 (Amazon R$ 198), Yara R$ 250 (R$ 190).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-09',
7: s(177, '6AnF1gl4cA', 8000),
9: s(250, '60TopNlhx9', 297),
10: s(280, '7AfmDWhGaO', 36),
12: s(235, '70MM1DhtvN', 1000),
20: s(300, '6q2vouiXGM', 14),
22: s(359, '5fqyQn8z30', 6),
23: s(297, '5qAOd68Li3', 17),
29: s(559, '4qHrRGC9js', 23),
30: s(530, '4fyRExCn4r', 283),
31: s(499, '5AuhpsAt3y', 20) };
