// Mercado Livre, 10/12/2026 (busca com a conta de afiliada; links pelo gerador em lote). n (ordem de post.json) -> [preço, link meli.la, nota, avaliações, obs]. Nota não lida.
// Anúncio mais de ~40% acima da Amazon ficou de fora. Fotos conferidas lado a lado com as da Amazon.
// Fora pela foto: 6 lençol (anúncio cinza), 11 castiçais (outro formato), 18 faqueiro Viena (o anúncio barato é prata; o dourado está o dobro).
// Sem ML: genéricos/importados sem o mesmo modelo, ou caros demais (tábua, taças, álbuns, roupões, carrinho, panela Overmont, malas, toalha Melissa etc.).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-10',
1: m(137.9, '2kdqhdX'),
3: m(65, '1RntgVo', 'parecido: mesma travessa LYOR Butterfly Flower em 31,5 cm'),
4: m(78.9, '27F5sEH', 'parecido: 6 anéis de folha dourada de outra loja'),
5: m(118.67, '32ayYDH'),
7: m(96.9, '1LfpL1a'),
8: m(191.99, '2LcH6ho', 'parecido: balde inox 3 L com os mesmos acessórios'),
9: m(206.71, '119mxmR'),
14: m(260, '1hHF6Kx'),
16: m(215.74, '2hsWYih'),
21: m(269.16, '24snFsX'),
25: m(303.05, '2YkXYe1'),
27: m(255.69, '2LdHhen', 'parecido: Dual Air cinza com 4 peças'),
29: m(399.9, '1bJPxEG'),
30: m(390.81, '1BzDtei'),
31: m(445.55, '2CLek8R'),
34: m(499, '1rwn4d9', 'escolher a voltagem no anúncio'),
35: m(678.57, '2VDd6Qb'),
36: m(664.47, '1G6Y2c1', 'bivolt'),
37: m(868.53, '2xc27kN'),
38: m(1061, '2N2aSbY') };
