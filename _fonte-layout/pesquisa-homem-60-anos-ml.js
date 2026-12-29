// Mercado Livre do post "presente para homem de 60 anos", pesquisado em 24/12/2026 no Chrome da A.G.
// Links meli.la do gerador em lote. Só o mesmo produto (marca e modelo), até 40% acima da Amazon.
// Acima da Amazon: Fit3 R$ 261,65 (Amazon R$ 198,55, 32%), Echo Show 5 R$ 799,99 (R$ 628,97, 27%, 2 vendidos).
// SEM Mercado Livre (19):
// B0CV91X2TK rádio AD-1088: só parecidos de outras marcas
// B08DT66C7L taças Ruvolo: só a versão lisa, sem os rótulos
// B0DM9PLZJM álbum Ical: a estampa "Felicidade" de 500 fotos não aparece
// B0CCBS5XFF nécessaire: sem marca, modelos diferentes
// B0DPXVV66G kit de pesca: molinete diferente na foto
// B0G4WZRQ24 coqueteleira: a parecida é da Moderna Mix, marca não confirmada na Amazon
// B0DGGCB94F cinto Bulliant: só anúncio internacional
// B076WXPCYM cadeira Mor: azul de alumínio não achada (R$ 175,06 = 45% acima; a de R$ 167,90 vem em cor sortida)
// B0G4NG7ZC5 tábua Hyatto: só a versão com divisórias
// B0CR1SBMVF chinelo Franboots: não achado
// B0CZPTP9JX Stanley Can Cooler: o preto é a versão Cup, com tampa e canudo; o modelo igual só em azul
// B09ZKK57SC pochete Le Voyage: modelo "Grande" não confirmado (o parecido é o P20)
// B0G1CBZHZR roupão Teka Classica: R$ 253 ou mais (51% acima)
// B09T355RD7 porta-retrato Frameo: só internacional
// B07Y4MNGW8 binóculo Binoteck: não achado
// B00FKL81I2 carteira Timberland Blix: só internacional
// B0FFN9YJCG rede Safira: o "caramelo" do anúncio é cor de areia na foto
// B0837436BH Royal Reserve: só internacional ou 109% acima
// B0FSH5MG9F polo Tommy: só outros modelos
const L = {
  '8543107792': [65.06, '1N999HW'], // p/MLB19424677
  B00V8IMTBG: [74.76, '2eSKEHT'], // up/MLBU1439501567
  B07ZRWVG38: [46.10, '1PaKW37'], // p/MLB18313292
  B0CVCLGV1W: [261.65, '2DAs1ky'], // up/MLBU5098511378
  // B07QN1H9TK mala Santino: fora do programa de afiliados do ML desde 29/12
  B0C8JQS1DB: [269.90, '1gcPoTU'], // p/MLB32436583
  B0BJ35JHXN: [398.97, '19GyXPd'], // p/MLB22607102
  B08W2HVRRG: [463, '19nf6BB'], // p/MLB23205603
  B0BX8XKNYK: [462.28, '23DgD7A'], // p/MLB27360661
  B09B2TSNNN: [799.99, '2j4Kjrz'], // up/MLBU3262952787
  B0FHLWXQ52: [425, '2VHguts'], // p/MLB58587282
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-24' }]));
