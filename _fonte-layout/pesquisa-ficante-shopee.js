// Shopee, 24/12/2026 (API do portal de afiliados, 5 s entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). O portal pediu uma verificação e a A.G. liberou. n (ordem do post) -> [preço, link curto, vendidos]
// Anúncio mais de ~40% acima da Amazon, internacional ou sem vendas ficou de fora; item sem marca só quando a foto é a mesma.
// Sem Shopee: 1 e 20 rosas na cúpula, 3 velas, 4 álbum, 7 astronauta, 9 varal, 16 kit caipirinha, 22 abridor, 24 mapa, 28 porta-copos, 30 pôster (só outros modelos);
// 6 colar e brincos: o igual custa R$ 176,25 (o dobro); 13 Novo Puxa Conversa: R$ 48,49 (48% acima); 15 LEGO Câmera: R$ 176,15 (55% acima); 23 LEGO Margaridas: R$ 149,90 (61% acima); 27 LEGO Mini Orquídea: R$ 329,90;
// 17 Escrevi um Livro Sobre Nós, 18 luminária cogumelo e 26 Stanley preto na faixa de preço: não achados; 19 LEGO Rosas: anúncios sem vendas
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-24',
2: s(169.07, '5LEVdopfl3', 4),
5: s(59, '5qAmEjnlkA', 2),
8: s(34.6, '9ARELcXfLE', 32),
10: s(222.11, '5frM2QoP59', 7),
11: s(99.99, '6AncdLmV4G', 22),
12: s(149, '2VtwdvyZ0E', 1000),
14: s(52.99, '50bfFDzkVr', 60),
21: s(124.89, '2qXAfF7zuS', 6),
25: s(41.94, '2gDkSw8dFR', 92),
29: s(35, '3BA13r6jEY', 1) };
