// Shopee, 10/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Anúncio mais de ~40% acima da Amazon ficou de fora. 1, 2 e 6: lojas oficiais. 8: mesmo link do post "presente para mulheres". 16: manta Formah LMPeter (cor a escolher). 27: loja oficial Lumai.
// Sem Shopee: 3, 9, 12, 14, 18, 19 (genéricos sem marca, modelo não confirmável); 4 Wolff Tulipa (com a marca, só sem vendas ou 45% acima); 5 Artoid, 7 copos Campineira, 11 Lawrence Frames, 13 Budamix, 17 vela Minerva, 22 abajur Rússia, 23 bandejas, 28 decanter, 29 Songmics, 34 cachepot, 35 Buddemeyer Florentina, 37 vaso flature, 39 TCZHCL, 40 Cá d'Oro (nenhum anúncio); 26 Idea Velas Spa Day, 32 Lumai Bali (não achados); 10 Wolff Imperatriz (R$ 67, 41% acima); 15 Ruvolo Element (R$ 158); 20 Nevada (R$ 96, 41% acima); 21 Oikos (R$ 136+, sem vendas); 24 Montosco (R$ 170); 30 Brinox Verona (R$ 200+); 36 Oster Inspire (só 1 anúncio, sem vendas); 38 kit Esporão (R$ 330+).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-10',
1: s(29.90, '4B2BJA5IH0', 300),
2: s(47.49, '40il6r5vbz', 1000),
6: s(47.90, '6L6ft8x2sS', 1000),
8: s(55.92, '9pgXXpiLDp', 40),
16: s(78.99, '6VQ65RwPXV', 141),
25: s(89.99, '60TpUWyJYQ', 31),
27: s(99.90, '1BOZjftuPM', 3000),
31: s(155.20, '1159XMuXkL', 526),
33: s(170.70, 'qljL3vB5K', 339) };
