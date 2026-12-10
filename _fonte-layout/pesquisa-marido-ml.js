// Mercado Livre, 09/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Sem ML: 3 cinto Bulliant (só anúncio internacional), 5 Kenner Kivah (o gerador recusou: "não cumpre os requisitos do Programa"), 6 Lenna's LE03 (só outra mochila Lenna's, modelo não confirmado), 9 roupão NY Threads (só internacional), 13 boné Tommy (só internacional), 14 Champion V1012 (só a Light Mini Script, outro modelo), 18 Kamier (anúncio sem vendas, modelo não confirmado; os outros são internacionais), 19 Mixology & Craft (só internacional), 20 carteira Tommy Oxford (só internacional), 23 Royal Reserve (só internacional), 27 Ray-Ban RB4187L (só anúncios de terceiros, variação e origem não confirmadas), 29 Samsonite Fiero 3.0 (R$ 949, 61% acima da Amazon), 31 Poligo (só internacional).
// Acima da Amazon: OneBlade QP2724/10 R$ 169 (Amazon R$ 121), Stanley R$ 349 (R$ 270), LEGO R$ 493 (R$ 375), JBL Flip 7 R$ 735 (R$ 590).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-09',
1: m(97, '1u476u6'),
2: m(81, '243KkPJ', 'Lupo 28000 gola V azul'),
4: m(169, '11sR3Tb', 'QP2724/10'),
7: m(161, '1LYMChy'),
8: m(113, '1iHJnCF'),
10: m(165, '29W9sq2', 'A158WA-1DF'),
11: m(170, '232skiq'),
12: m(240, '2eCNbVi'),
15: m(225, '2ncwzvU'),
16: m(269, '2oxajeQ'),
17: m(349, '2SCSKsP', '950 ml Hammertone Green'),
21: m(369, '1T9wX4M'),
22: m(493, '16PgPEM'),
24: m(459, '2KX2vgN'),
25: m(529, '2xMVvhs'),
26: m(398, '2YWrA1G'),
28: m(527, '21iBXT6'),
30: m(735, '2hZeCdt'),
32: m(1050, '2dj7Qwt'),
33: m(2799, '1dk574D') };
