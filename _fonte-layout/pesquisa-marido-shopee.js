// Shopee, 09/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Cor na variação: 5 (Kenner Kivah), 21 (TRES LOV). 7: tábua grande + petisqueira circular + suporte magnético (mesmo conjunto).
// Sem Shopee: 3 Bulliant, 6 Lenna's, 9 NY Threads, 13 boné Tommy, 18 Kamier, 19 Mixology & Craft, 20 carteira Tommy Oxford, 23 Royal Reserve, 31 Poligo (nenhum anúncio); 14 Champion (só a Light Mini Script, sem vendas); 17 Stanley (só anúncios sem vendas); 26 vitrola (só a Sonetto Volare, outro modelo); 27 Ray-Ban (R$ 780, sem vendas); 29 Samsonite (só média/grande); 33 GoPro (kit com outros acessórios, sem vendas);
// 4 OneBlade (R$ 233, 92% acima da Amazon), 8 Calvin Klein (R$ 269, 72% acima), 12 Polo Sport (R$ 410, 71% acima), 22 LEGO (R$ 749, o dobro), 25 212 VIP Black (só R$ 150, preço de imitação).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-09',
1: s(126, 'LpS3x6oOl', 9),
2: s(120, '2BH6FJzpg8', 596),
5: s(165, '20xg310T17', 8000),
7: s(120, '2VtwdvyZ0E', 1000),
10: s(189, '2LaWRczCLD', 30),
11: s(180, '1158rCCbKu', 17),
15: s(284, '1BOZ3VBxzx', 73),
16: s(260, 'gSISaDs0s', 96),
21: s(410, 'qlietDEfv', 263),
24: s(484, '1gKpeQA3z6', 88),
28: s(609, '1qeFqk8xHN', 792),
30: s(655, '1LhzFpArII', 176),
32: s(917, '1W1PS8ADxL', 1000) };
