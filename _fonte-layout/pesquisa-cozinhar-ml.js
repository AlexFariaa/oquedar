// Mercado Livre, 29/12/2026 (busca com a conta de afiliada, uma aba; fotos comparadas com a Amazon). ASIN -> [preço, código meli.la].
// Links meli.la do gerador em lote, etiqueta annayurigheorghiu. Só o mesmo produto, com vendas, nacional e até 40% acima da Amazon.
// Sem ML, com o motivo:
// B00006JSUA frigideira Lodge: só internacional ou anúncio nacional sem vendas
// B08HC27ZCM kit de pão Kook, B09NLTWL9R balança arboleaf, B085NSXPG4 termômetro TP17H, B0BYK577KX kit sushi 27: só anúncio internacional (ou kit diferente)
// B0H51Y3BK2 avental, B0F2426MJ1 pedra de amolar, B0F8JLTL76 moedores: sem marca e com foto diferente (avental também 73% acima)
// B0FYYS4JCD bowls Porto Brasil: só o conjunto de uma cor, o do post é colorido
// B08746TZ2V mixer Pro Mix 4 em 1 SpeedTouch: só outros modelos (RI2622)
// B0CC3P7XZN maçarico Nautika: a partir de 43% acima
// B08FRSYWD3 travessa Germer quadrada verde 2 L: não achei na cor
// B0B98TSH56 wok de ferro fundido leve: nenhum igual
const L = {
  B00KQV7E0C: [247.99, '2rn8GK7'],
  '8592754143': [205.91, '2hC7dq1'],
  B00SX7LT84: [717, '22YQbjq'],
  B07QNZGP3X: [52.99, '28sLtRp'],
  B07GS3MLJX: [119, '1tDZzp6'],
  B0FDK26ZPV: [149.9, '2BeJNMG'],
  B0821SHKZV: [229.9, '2Hdcuoa'],
  B0916KFMN7: [197.27, '15iXFsf'],
  '8527902958': [128.56, '11G9KiX'],
  B07YQ6LY2S: [179.25, '2Uk7SHt'],
  B0CJFSPNLY: [167.28, '1v3MEi6'],
  B076MBZJ7Q: [168.2, '32QFvV4'],
  '8539611090': [132.7, '1LvYutG'],
  B084CQ33GN: [208.9, '2ec9CUr'],
  B07G4JNNDG: [115.9, '173Wszx'],
  '8578277155': [179.9, '2UrCHWK'],
  B0G4WZRQ24: [141.97, '25YxGbA'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-29' }]));
