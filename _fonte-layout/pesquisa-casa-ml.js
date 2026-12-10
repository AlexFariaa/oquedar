// Mercado Livre, 10/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Anúncio mais de ~40% acima da Amazon ficou de fora. Marcas da Amazon conferidas com o Playwright.
// Sem ML: 3, 9, 12, 14, 18, 19 (genéricos sem marca, modelo não confirmável); 2 Wolff Pearl coração (R$ 60+, 62% acima); 5 Artoid, 7 copos Campineira, 13 Budamix 100 ml, 15 Ruvolo Element, 35 toalhas Buddemeyer Florentina (jogo), 40 Cá d'Oro 17770 (não achados); 11 Lawrence Frames (só internacional); 16 manta Formah (sem vendas ou o dobro do preço); 22 abajur Rússia (o parecido é da Pama Decor, outra marca); 23 bandejas, 28 decanter, 37 vaso flature (marca não confirmada nos anúncios); 25 porta-retrato Mart 19554 (52% acima); 26 Idea Velas Spa Day (não achada); 29 Songmics (R$ 239, o dobro); 32 Lumai Bali (não achada); 34 cachepot Joelma (52% acima); 38 kit Esporão (R$ 293+, 47% acima); 39 TCZHCL (só internacional).
// 8: mesmo link do post "presente para mulheres". 20: 37% acima da Amazon.
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-10',
1: m(20.93, '1yb1jTS', 'Coala 260 ml chá branco, +100 mil vendidos'),
4: m(42, '1hVT9U3', 'Wolff Tulipa 19 cm, +25 vendidos'),
6: m(48, '2C3SdNb', 'LYOR Diamond fio de ouro, +1000 vendidos'),
8: m(40, '2y8fTEY', 'Giorno Casa 150 ml, +1000 vendidos'),
10: m(61, '1hRDkAi', 'Wolff Imperatriz 110 ml, +1000 vendidos'),
17: m(62, '2XVG1dj', 'Minerva chá branco 150 g, +50 vendidos'),
20: m(93, '1sN9iNJ', 'Nevada 190 ml, +100 vendidos'),
21: m(59, '288YP8y', 'Oikos 4 nichos, +100 vendidos'),
24: m(70, '1kCopu1', 'Montosco trufado 125 ml, +10 mil vendidos'),
27: m(94, '1UvnTKx', 'Lumai porta-chaves preto, +5 mil vendidos'),
30: m(122, '1D6PSMT', 'Brinox Verona verde, +100 vendidos'),
31: m(140, '1RXQfjE', 'Bohemia Xtra vinho branco 360 ml, +50 vendidos'),
33: m(173, '2RiMtqR', 'Bohemia Xtra vinho tinto 460 ml, +50 vendidos'),
36: m(170, '232skiq', 'Oster Inspire abridor elétrico, +1000 vendidos') };
