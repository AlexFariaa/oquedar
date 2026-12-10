// Mercado Livre, 10/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Anúncio mais de ~40% acima da Amazon ficou de fora. Marcador Ler & Ser, aparador Geguton, Antes que o café esfrie, luminária, bule e Colorsoft conferidos pela foto do anúncio; os 12 links conferidos até o produto na página da etiqueta.
// 10: a versão colorida (a preta é outra). 11: edição Sextante rosa. 33: vendedor nacional, o mesmo Colorsoft 16 GB preto (o anúncio diz "lançamento 2025").
// Sem ML: 3 luz com clipe, 13 travesseiro triangular, 14 marcador de pena e 15 ecobag (genéricos sem marca, modelo não confirmável); 9 capa Van Gogh (sem marca, modelo não confirmável); 17 capa de livro com zíper (sem marca no anúncio, modelo não confirmável); 4 Geguton Cabo de Guerra (43% acima); 7 luz de pescoço Bemmy (não achada); 12 suporte Amazon Basics (não achado); 16 Readaeer, 20 bolsa HoYiXi, 21 mesa Vasagle, 25 capa LParkin, 26 Oracer, 28 manta Pavilia, 30 Cutebee Morita-Ya e 31 Flippy (só internacional); 19 marcadores ELII e 22 Tilisma (não achados); 23 capa de tecido Amazon (a original está 77% acima; as baratas são outra marca); 32 Kindle 2026 (só revenda quase sem vendas, com 30 dias de preparo e entrega em janeiro; o modelo 2024 é outro).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-10',
1: m(19, '1L877Be', 'Ler & Ser Noite Estrelada, +100 vendidos, 28% acima'),
2: m(38, '2j4adtf', 'Bertrand, +10 mil vendidos'),
5: m(41, '2qKJ8Qv', 'Record, +10 mil vendidos'),
6: m(32, '1Lh7gFR', 'Faber-Castell Grifpen pastel 6 cores, +10 mil vendidos'),
8: m(47, '2cJCAcZ', 'Valentina, volume 1, +5 mil vendidos'),
10: m(78, '2sXeeAW', 'Geguton Árvore colorido, +100 vendidos, 30% acima'),
11: m(31, '25RgfFR', 'Sextante, capa rosa, +1000 vendidos'),
18: m(125, '1H1pyqe', 'Mimo Style 600 ml, +100 vendidos'),
24: m(151, '2CsDmmw', 'Stanley Camp Mug Hammertone Green 350 ml, +5 mil vendidos'),
27: m(179, '2j3aD6o', 'TechLed 1,9 m preta, +1000 vendidos'),
29: m(231, '1PfVR72', 'LEGO 31169, +1000 vendidos'),
33: m(1699, '12w2p4z', 'Kindle Colorsoft 16 GB preto, +25 vendidos') };
