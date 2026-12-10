// Mercado Livre, 09/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Sem ML: 1 colar Coração do Oceano, 2 conjunto ponto de luz, 3 caixa de música, 4 bombas de banho, 5 cesta azul, 11 kit girassol, 21 rosa encantada (genéricos sem marca, modelo não confirmável); 6 LUMAI Bali (só a Verona, outro modelo); 8 prancha Philips ThermoProtect (não achada, só escovas Philips); 13 Suhctuptx, 24 Calvin Klein Lucy, 25 Kendal, 28 KNQZE 4D (só anúncio internacional); 14 Bare Vanilla mini duo (só a Bare, outra fragrância, ou internacional); 16 Natura Essencial Exclusivo (kits com outro conteúdo ou Exclusivo Floral, sem vendas); 17 SAPJON (não achado); 19 LEGO 10313 (nacional a partir de R$ 522, 76% acima da Amazon; o resto internacional); 26 Ray-Ban Erika RB4171 (só terceiros, cor/variação não confirmada); 27 My Way (tamanho não confirmado; 30 ml a R$ 569 sem vendas); 32 pijama Victoria's Secret (outros modelos, a partir de R$ 729); 33 Swarovski Subtle (não achada); 34 Kindle 16 GB (R$ 1.019+, sem vendas); 35 Michael Kors Pyper (modelo não confirmado, sem vendas, ou internacional).
// Acima da Amazon: Fit3 R$ 256 (Amazon R$ 198), JBL Tune 520BT R$ 279 (R$ 216), Kipling Parac R$ 354 (R$ 281).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-09',
7: m(180, '28kFwhQ', 'Taiff Curves 25 mm, catálogo +100 mil vendidos'),
9: m(205, '2qQvRFa', 'Yara 100 ml'),
10: m(256, '2HLkpCk', 'Fit3 Rosé'),
12: m(279, '1iWBjHv', 'Tune 520BT preto'),
15: m(274, '1V4dQ7K', 'LEGO 10311'),
18: m(354, '1vpz5X1'),
20: m(349, '2G6okND'),
22: m(318, '29QAJ68', 'La Vie est Belle EDP 30 ml'),
23: m(261, '1JgQDCR', 'Rommanel 531965'),
29: m(499, '2QN5C4z', 'Essenza Mini preta 127V'),
30: m(477, '2iBQ89k', 'Raveo Sonetto Chrome Black'),
31: m(448, '2KPofQs', 'Instax Mini 12 Lilás') };
