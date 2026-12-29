// Shopee, 29/12/2026 (API do portal de afiliados, 5 a 6 s entre buscas; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto].
// Entram só anúncios com vendas, do mesmo produto e até 40% acima da Amazon.
// Sem Shopee: 2, 3, 4 (30 ml só acima de 40%), 5, 7 (outro mostrador), 8, 9 (só taça avulsa), 10, 16 (sem vendas), 17, 19, 20, 21, 23, 25, 26, 27, 28, 29.
const U = c => 'https://s.shopee.com.br/' + c;
module.exports = {
  1: [99, U('60UKF4dRAf')],      // 383174398/8360393535
  6: [479, U('6VQapzbX9m')],     // 898761179/19897762326
  11: [179, U('6L7AdgcAUl')],    // 377643846/19899386130, 522908
  12: [459.9, U('5VY3e9fLBc')],  // 898761179/19899332941
  13: [169.9, U('5LEdRqfyWb')],  // 1449315579/23793721842, Party Games
  14: [109.99, U('2VuS4gGUQU')], // 962406428/22592349907
  15: [349.99, U('2Lb1sNH7lT')], // 602117686/51110117684, 100 ml
  18: [71.9, U('1W1usqKISK')],   // 1483694543/22698784348, kit 2 de 380 ml
  22: [281.4, U('1LiUgXKvnJ')],  // 1194980496/23095033742, 2035MKL
  24: [146.8, U('1qelHSJ1mQ')],  // 304278646/23198658831
  30: [499, U('4fywegGZG4')],    // 213364767/22693488399, mesmo modelo e cor
};
module.exports.data = '2026-12-29';
