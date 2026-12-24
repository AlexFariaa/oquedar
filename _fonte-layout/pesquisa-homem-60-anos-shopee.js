// Shopee, 24/12/2026 (API do portal de afiliados, 5 a 7 s entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Entram só anúncios nacionais, com vendas, do mesmo produto e até 40% acima da Amazon.
// Sem Shopee:
//   mais de 40% acima da Amazon ou sem vendas: B00V8IMTBG alicate Stanley (122,88, sem vendas), B0CZPTP9JX Can Cooler (266,52, sem vendas), B0BX8XKNYK Instax branca (712), B0FHLWXQ52 Stanley Jug (856,94, sem vendas), B07QN1H9TK mala Santino (499, sem vendas), B0C8JQS1DB kit jardinagem (311,11, sem vendas)
//   óculos B07ZRWVG38: o igual (493576959/16370414109) é vendido do exterior; nos nacionais não dá para confirmar o modelo 2462
//   outra versão: B08DT66C7L taças (sem os rótulos), B0DM9PLZJM álbum (outra estampa), B0DPXVV66G kit pesca (outro molinete), B0G1CBZHZR roupão (outro modelo Teka), B0G4WZRQ24 coqueteleira e B0CCBS5XFF nécessaire (parecidas, foto diferente), B07Y4MNGW8 binóculo, B0G4NG7ZC5 tábua, B0FFN9YJCG rede, B0FSH5MG9F polo, B0CR1SBMVF chinelo
//   não achados: B0DGGCB94F cinto, B09ZKK57SC pochete, B09T355RD7 porta-retrato, B00FKL81I2 carteira, B0837436BH decantador
const L = {
  '8543107792': [71.91, '5VXvrYSHlu'], // Leitura Mooca, 287 vendidos
  B0CV91X2TK: [75.25, '5LEVfFSv6t'], // rádio vermelho, 9 vendidos
  B0CVCLGV1W: [219.45, '50bfGdUBmq'], // Fit3 grafite, 5 mil vendidos
  B076WXPCYM: [149.65, '5Av5SwTYRt'], // cadeira Mor azul, 1 vendido
  B0BJ35JHXN: [439, '4fyos1VSSo'], // vitrola Pulse Morrison SP613, 273 vendidos
  B08W2HVRRG: [609, '4fyos3ZOS1'], // Orient MBSC1039 G1NX, 3 vendidos
  B09B2TSNNN: [759, '5Av5SyXUR8'], // Echo Show 5 3ª geração preto, 80 vendidos
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-24' }]));
