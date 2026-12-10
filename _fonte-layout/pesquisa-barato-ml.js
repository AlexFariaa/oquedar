// Mercado Livre, 09/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Post de presentes baratos: anúncio mais de ~30% acima da Amazon ficou de fora.
// Sem ML: 1 luminária touch, 2 taça térmica, 4 bola de cristal 3D, 6 caneca natalina 3D, 7 kit 10 pincéis, 10 projetor astronauta, 18 kit lip gloss, 28 massageador mãozinha (genéricos sem marca, modelo não confirmável);
// 3 Easy Drinks Cosmopolitan (o anúncio de R$ 32,90 foi recusado pelo gerador, vendedor com reputação vermelha ou laranja; o catálogo custa R$ 39,90, 33% acima); 13 Contigo Matterhorn 591 ml (nacional a partir de R$ 69,92, 67% acima; catálogo só internacional); 14 porta-retrato Mart (só o 15x20, outro tamanho); 15 Lindt Lindor branco 100 g (R$ 59,17, 35% acima); 17 copo Romantic Crown 1,18 L (R$ 59,99, sem vendas, 32% acima); 22 trio de argolas Jú Folheados, 23 velas Idea Velas Italian Gelato, 24 pantufa BEMMY, 26 máscaras Beauty Friends (não achados); 32 Natura Tododia Cereja e Avelã (o kit de R$ 88,86 não confirma a fragrância; Cereja e Avelã a R$ 109,90 sem vendas ou R$ 129,90, 52% acima); 34 Kopenhagen Degradê Duo (a partir de R$ 166, 76% acima).
// 9: Diário do Peregrino da Pão Diário (mesmo ISBN da Amazon), R$ 47,93, 30% acima, +500 vendidos. 19: kit de Natal 26 da Eudora, vendas não mostradas. 31: Stacking Beer Pint Black 2.0.
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-09',
5: m(32.87, '1FSYCHa', 'Camelot, +10 mil vendidos'),
8: m(40.70, '1KiTH7T', 'Kit Coffret Flor de Maracujá, 4 vendidos'),
9: m(47.93, '1fGcoyG', 'Pão Diário, capa dura'),
11: m(40.94, '1sJFwyN', 'Granado glicerina rosa 120 ml + 2 barras'),
12: m(39, '1pzy5Ec', 'Alta Books, +50 mil vendidos'),
16: m(39, '1ieZb9C', 'Ferrero Collection 77 g, 7 un.'),
19: m(52.98, '19eV5Ac', 'Kit Instance Morango Natal 26'),
20: m(48.99, '1o8pucf', 'Geguton filme ou série'),
21: m(51.99, '12VA9Fh', 'Brand Collection 093, +1000 vendidos'),
25: m(59, '33LnvPq', 'Kit Presente Via Aroma 2 essências'),
27: m(78.80, '2oCHuxP', 'Granado Pink Duo Essencial'),
29: m(87.93, '2c5pDez', 'Kit relaxante pés Pink 4 itens + lata'),
30: m(80.09, '27GFXAP', 'i2GO Essential Sound Go, +10 mil vendidos'),
31: m(81.90, '19QSjQf', 'Stanley Stacking Pint Black 2.0 473 ml'),
33: m(97.97, '1u476u6', 'Human 3 em 1 + balm + óleo') };
