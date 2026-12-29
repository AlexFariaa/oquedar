// Mercado Livre, 29/12/2026 (busca com a conta de afiliada, uma aba). n (ordem de post.json) -> [preço, link meli.la]. Nota não lida.
// Links meli.la do gerador em lote, etiqueta annayurigheorghiu. Só o mesmo produto, nacional e até 40% acima da Amazon.
// 6, 10, 12, 24 e 30 reaproveitam links de outros posts (mesmo ASIN). Sem ML: 2, 3, 5, 8, 9, 17, 19, 20, 21, 23, 25, 27, 28, 29
// (sem o mesmo produto, só usado/internacional, outro modelo ou caro demais).
const U = c => 'https://meli.la/' + c;
module.exports = {
  1: [99, U('1fzrgpt')],          // p/MLB69275622
  4: [298.83, U('29QAJ68')],      // p/MLB5360656, 30 ml
  6: [462.28, U('23DgD7A')],
  7: [273, U('2wAZiMt')],         // p/MLB22662949, 2115MPP/1K
  10: [32.41, U('1MkpRX5')],
  11: [173.15, U('2UpSnXT')],     // up/MLBU1750452049, 522908
  12: [448, U('2YWrA1G')],
  13: [129.9, U('2nfMT5M')],      // up/MLBU2334566267, loja oficial Party Games
  14: [76.46, U('13WwvCQ')],      // p/MLB26905114
  15: [260, U('2x1Tp2N')],        // p/MLB3821589, 100 ml
  16: [519.56, U('1aLAF7s')],     // p/MLB45381672
  18: [74, U('2csZCiD')],         // p/MLB33387221, kit 2 de 380 ml
  22: [299.39, U('2FsDanE')],     // p/MLB20289662
  24: [149.9, U('2BeJNMG')],
  26: [49.08, U('1qdEsPi')],      // p/MLB13310121
  30: [430, U('2Z2cy4D')],
};
module.exports.data = '2026-12-29';
