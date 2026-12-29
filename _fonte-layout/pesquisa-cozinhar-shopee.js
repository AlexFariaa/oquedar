// Shopee, 29/12/2026 (API do portal de afiliados, pausas entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Entram só anúncios nacionais, com vendas, do mesmo produto e até 40% acima da Amazon; item sem marca só quando a foto é a mesma.
// Sem Shopee, com o motivo:
// B00006JSUA frigideira Lodge, B07QNZGP3X pilão Wolff, B08HC27ZCM kit de pão Kook, B09NLTWL9R balança arboleaf, B085NSXPG4 termômetro TP17H,
// B0CC3P7XZN maçarico Nautika, B0B98TSH56 wok, B0H51Y3BK2 avental, 8527902958 Le Cordon Bleu, 8539611090 Pão nosso: nenhum dentro das regras
// B0821SHKZV tábua Stolf: o anúncio não diz o tamanho (o do post é 44 x 29,5 cm)
// B0FYYS4JCD bowls Porto Brasil: só o conjunto de uma cor
// B08746TZ2V mixer Pro Mix 4 em 1: só o 3 em 1
// B0BYK577KX kit sushi, B0F2426MJ1 pedra de amolar, B0F8JLTL76 moedores: sem marca e com foto diferente
const L = {
  B00KQV7E0C: [238.18, '4fywfHakcu'],
  '8592754143': [253.21, '4qIMraa7Hx'],
  B00SX7LT84: [711.63, '50bn3tZTx0'],
  B07GS3MLJX: [123.84, '5AvDGCYqc3'],
  B0FDK26ZPV: [146.8, '2gDsHbiMga'],
  B0916KFMN7: [214.6, '2qXITvcaBX'],
  B07YQ6LY2S: [189, '3g6PTSZPUi'],
  B0CJFSPNLY: [199.9, '3qPpflYm9l'],
  B076MBZJ7Q: [139.9, '3LTZ4qagAg'], // o anúncio tem 34 e 38 cm: escolher 34
  B084CQ33GN: [219.9, '3VmzH9a2pj'],
  B07G4JNNDG: [105.97, '4B2g4Uqg4k'],
  '8578277155': [148.81, '40jFsBrJPj'],
  B08FRSYWD3: [144.9, '1BP4Uz26AC'], // cor Verdigris (verde)
  B0G4WZRQ24: [170, '115eIg2jVB'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-29' }]));
