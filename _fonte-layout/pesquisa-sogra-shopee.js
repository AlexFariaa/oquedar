// Shopee, 10/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Anúncio mais de ~40% acima da Amazon ficou de fora. 2, 10, 17, 27, 31 e 37: lojas oficiais. 4: mesmo link do post "presente para mulheres". Fotos conferidas em 1, 3, 7, 12, 23, 25 e 31.
// 3 e 7: anúncio com várias cores. 31: Arno Soleil marfim (conferir a voltagem na hora da compra). 34 e 36: só 1 venda cada.
// Sem Shopee: 5 colar Stella, 9 jogo americano UpShop, 28 pashmina Achillea, 33 massageador Viktor Jurgen (nenhum anúncio); 6 Geguton "Coisas Simples" (R$ 117, sem vendas); 8 kit aromatizador e 20 kit banho spa (genéricos sem marca, modelo não confirmável); 11 copos Wolff Mauve (64% acima); 13 xícaras Porto Brasil Roma (61% acima); 14 kit Natura (só outra composição ou 73% acima); 15 bule Tramontina (sem vendas, 52% acima); 18 porta-joias Songmics (só outro modelo); 19 xícaras Oxford Pink Sand (o dobro); 21 boleira Wolff Pearl (84% acima); 22 jardinagem Tramontina (só kits de 3 ou 4 peças); 24 vaso Wolff Italy (41% acima); 26 Cacharel Anaïs Anaïs (mais que o dobro); 30 bolsa Lezard 2193 (não achada); 32 Lindt Lindor sortido 337 g (só o ao leite).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-10',
1: s(41.99, '80EttYnZHJ', 1000),
2: s(23.99, '8VBAUTlfGQ', 2000),
3: s(62.90, '8KrkIAmIbP', 205),
4: s(55.92, '9pgXXpiLDp', 40),
7: s(78.99, 'AAJOTXfJsm', 141),
10: s(40.30, '9zzyHEfxDl', 47),
12: s(81.00, '7pvThHN40y', 312),
16: s(163.26, '7fc3UyNhLx', 105),
17: s(129.90, '7VIdIfOKgw', 1000),
23: s(79.80, '7KzD6MOy1v', 10),
25: s(153.90, '5qAPJbUg4e', 85),
27: s(169.99, '1qeGYHRV0F', 7000),
29: s(179.90, '20xgkaQrfI', 943),
31: s(169.00, '2BH6wtQEKL', 676),
34: s(367.00, '2LaX9CPazO', 1),
35: s(689.00, '2VtxLVOxeR', 6),
36: s(399.80, '5qAPJeBnZv', 1),
37: s(649.90, '5AuiWQEKvo', 19) };
