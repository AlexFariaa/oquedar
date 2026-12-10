// Shopee, 10/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Anúncio mais de ~40% acima da Amazon ficou de fora. Capacho, meias, mochila, aparador, caneca, varinha e comedouro conferidos pela foto do anúncio. Os 10 links conferidos até o produto com an_18314191071.
// 4: só 1 venda. 10: 41% acima.
// Sem Shopee: 1 caneca Livros, Café e Gatos (o mesmo desenho está sem vendas); 9 colar, 18 bolsa de lona, 19 luminária, 21 pijama, 22 vaso, 23 pulseira, 24 pantufa, 25 porta-joias, 26 e 32 nécessaires, 29 caneca com gatinho no fundo, 37 garrafa, 16 caixa presente, 36 casinha cama, 11 almofada, 14 kit 4 quadrinhos, 30 quebra-cabeça e 35 relógio (nenhum anúncio igual com vendas; só outros modelos); 13 Exploding Kittens (80%+ acima); 15 O encantador de gatos (sem vendas); 27 bebedouro Newpet (só a versão com sensor ou sem vendas); 33 LEGO 40813 (só internacional, sem vendas); 41 LEGO 21349 (sem vendas e o dobro do preço); 38 Feandrea, 5 Lependor, 20 Britimes, 28 manta Sleepwish, 31 Conlun, 34 Zakkart e 39 Razer Kitty Ears (não achados).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-10',
2: s(52.11, '5AuiZZncFx', 1000),
3: s(50.92, '4fyRyepWGs', 323),
4: s(40.00, '4qHsAxosvv', 1),
6: s(69.90, '5qAPMnl4u8', 829),
7: s(66.90, '5fqzAUliF7', 15),
8: s(34.90, '5LE8luYyVK', 1000),
10: s(28.17, '5VXYyDYLAN', 34),
12: s(71.03, '7fc3YCQ5lo', 278),
17: s(99.95, '7pvTkVPSQr', 104),
40: s(249.98, '7KzD9aRMRm', 3000) };
