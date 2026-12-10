// Mercado Livre, 09-10/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Post de presentes até R$ 100: anúncio mais de ~30% acima da Amazon ficou de fora. Títulos da Amazon conferidos com o Playwright.
// Sem ML: 4, 11, 13, 15, 17, 18, 23, 26, 30, 35, 38, 39 (genéricos sem marca, modelo não confirmável); 1 Eachy, 14 planner ACOTAR Velaris, 28 Lavenderi, 33 NY Threads, 34 Bestshe, 36 Idea Velas Spa Day (não achados); 2 Lomiss (anúncios sem marca); 3 Wolff Ice branca (R$ 50, 43% acima); 5 Songmics (só internacional); 7 Santo Estillo (só outras marcas); 12 LYOR Explorer rosa (R$ 73, 44% acima); 21 Océane Daily Makeup (R$ 99+); 22 Granado Terrapeutics 230 ml (R$ 89, 42% acima); 25 Romantic Crown (vários modelos da marca, o mesmo não foi achado); 27 Lorena (o anúncio "Lorena" é da Leblon, não da Willibags); 29 Nine West (R$ 249 ou internacional).
// 6: kit Ultra Diamond 9 tons, 5 itens. 8: vendido pela Dakota Lingerie. 16: Contigo rosê 414 ml com alça. 24: fragrância Baunilha Lisa. 32: kit com caixa de madeira da loja oficial Orgânica. 37: catálogo do Redmi Buds 6 Play (cor a escolher).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-10',
6: m(31, '1ti1Vnp', 'Labotrat banho de lua 9 tons, +100 vendidos'),
8: m(46.90, '1dnpto3', 'Dakota Robe Hoby, +100 vendidos'),
9: m(40, '2y8fTEY', 'Giorno Casa 150 ml, +1000 vendidos'),
10: m(46, '22y89YA', 'Willibags sacola + nécessaire, +1000 vendidos'),
16: m(54, '2F6JCkD', 'Contigo rosê 414 ml, +50 vendidos'),
19: m(59, '1ygsgzu', 'La Rive Her Choice 100 ml, +10 mil vendidos'),
20: m(53, '2L4QTwk', 'La Rive Cuté Woman 100 ml, +50 mil vendidos'),
24: m(62, '1oFxdDZ', 'Minerva baunilha 150 g, +50 vendidos'),
31: m(93, '1t1Q28y', 'Gabriela Sabatini EDT 60 ml, +10 mil vendidos'),
32: m(89.90, '1j2T2q2', 'Orgânica chá branco e gengibre, loja oficial'),
37: m(83, '12iU1rY', 'Redmi Buds 6 Play, +10 mil vendidos') };
