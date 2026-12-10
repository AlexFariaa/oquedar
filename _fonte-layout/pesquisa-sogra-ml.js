// Mercado Livre, 10/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Anúncio mais de ~40% acima da Amazon ficou de fora. Colar, copos, kit Natura, jardinagem, xícaras Schmidt, chá Twinings e La Vie Est Belle conferidos pela foto/página do anúncio.
// Sem ML: 6 Geguton "Coisas Simples" (só outra estampa; o anúncio dela não tem vendas e é 40% mais caro); 7 manta Formah (não achada); 8 kit aromatizador e 20 kit banho spa (genéricos sem marca, modelo não confirmável); 9 jogo americano UpShop (anúncios sem a marca); 18 porta-joias Songmics (só internacional ou anúncio sem a marca, sem vendas); 23 petisqueiras LYOR 31 x 14,5 (o mesmo tamanho está sem vendas; os com vendas são outro modelo); 24 vaso Wolff Italy 10 x 11 (45% acima); 26 Cacharel Anaïs Anaïs (nacional pelo dobro do preço; o barato é internacional); 28 pashmina Achillea (não achada); 30 bolsa Lezard 2193 (não achada); 31 chaleira Arno Soleil (45% acima); 32 Lindt Lindor sortido 337 g (só sem vendas, 32% acima, ou de outro sabor); 33 almofada Viktor Jurgen (só internacional).
// 4: mesmo link dos posts "presente para mulheres" e "presente para casa".
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-10',
1: m(43.64, '1huGyMg', 'Giorno Bagno 3x100 g, +10 mil vendidos'),
2: m(21, '1J32P5u', 'Devocional Um tempo especial com Deus, +1000 vendidos'),
3: m(62, '1BDVXFR', 'Mariart 154F, +100 vendidos'),
4: m(40, '2y8fTEY', 'Giorno Casa 150 ml, +1000 vendidos'),
5: m(83, '2VAedek', 'Stella Semijoias (loja oficial), +50 vendidos'),
10: m(37, '1zHQMjZ', 'Wolff Bambu 10 x 15, +500 vendidos'),
11: m(91, '2bsuK4y', 'Wolff Mauve 350 ml transparente, 32% acima'),
12: m(97, '2nXeKSN', 'Rommanel 522957, +100 vendidos'),
13: m(120, '32jxiHc', 'Porto Brasil Roma branco, 6 xícaras'),
14: m(88, '2WuWuJY', 'Natura Tododia hidratante + 5 sabonetes, +50 vendidos'),
15: m(115, '1htdwjS', 'Tramontina 600 ml, +1000 vendidos'),
16: m(153, '2AnSXX6', 'Panelinha, +50 vendidos, 26% acima'),
17: m(97, '1JZdM3z', 'Oxford Ryo Maresia 2 baixelas, +1000 vendidos'),
19: m(124, '2N2RbiA', 'Oxford Ryo Pink Sand 220 ml, +1000 vendidos'),
21: m(179, '1Qnzq7u', 'Wolff Pearl 31 cm, +5 mil vendidos'),
22: m(152, '1VSw2Vu', 'Tramontina Pro 78119/801, +50 vendidos'),
25: m(149, '1imJAFv', 'Schmidt Pomerode café 70 ml, +1000 vendidos'),
27: m(154, '1NuJxAU', 'Ferrero Rocher 48 un, +5 mil vendidos'),
29: m(169, '2DMKnbB', 'Twinings 10 caixas, 100 sachês, +1000 vendidos'),
34: m(369, '24wrLEU', 'Bialetti Venus 6 xícaras, +1000 vendidos'),
35: m(512, '1Zgg7kh', 'Eternity EDP 100 ml feminino, +100 vendidos'),
36: m(399, '1gRY6sp', 'Schmidt Pomerode 20 peças, +1000 vendidos'),
37: m(664, '1fvWHRa', 'La Vie Est Belle 100 ml, +50 mil vendidos') };
