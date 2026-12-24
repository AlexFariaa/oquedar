// Mercado Livre, 24/12/2026 (busca com a conta de afiliada; links pelo gerador em lote). ASIN -> lojas.ml. Nota não lida.
// Só o mesmo produto (marca e modelo), nacional, com vendas e até ~40% acima da Amazon.
// Sem ML: B0CLMCHCJS Bloqueio (R$ 69,90, 55% acima); B07YZQ66S6 The Mind (R$ 66,60, 42% acima); B0CGY3FHDR LEGO Câmera Retrô (R$ 184,77, 62% acima);
// B0DLJD5K46 bola Trionda Training (R$ 249,90, 62% acima; a de R$ 159 não tem vendas); B076X7CZS2 basquete DM Toys (R$ 178, 55% acima, sem vendas);
// B07Q1GHB5X binóculo Hontry e B0FKG8FTYY relógio CKV (só internacionais); B0DFXGRM4L walkie-talkie (o mesmo só internacional);
// B076H4QDNN globo (o do ML é Libreria, com outro mapa); B0DV6T6XHR patins (só outros modelos); B07G87482Q ukulele (o preto aparece com a marca RRister na foto; o Makanu natural custa R$ 137,90, 52% acima);
// B0D4J7WYF3 microscópio Polibrinq (caixa Polilab, diferente da Educaplay do post; a Educaplay custa a partir de R$ 169).
const L = {
  B0CGY1Q3YP: [269.49, '12X8KbF'], // p/MLB34116515
  B0B78424R4: [35.60, '2B1sGyd'], // p/MLB2114108802
  6555114746: [52.67, '1p9wNce'], // p/MLB45882615, 22% acima
  8574067547: [45.52, '1ZK94Tq'], // p/MLB19284824
  B08DPYNFW9: [43.02, '2MZS9ii'], // p/MLB19373947
  8543108667: [66.90, '2xDTV7a'], // p/MLB25512242
  B077PLGRBY: [105.20, '1pP3stR'], // up/MLBU1981462515, loja oficial Estrela, 38% acima
  6555648309: [79.58, '1eBiPkv'], // p/MLB35424717
  B07D64K7BH: [103.40, '1YNzHp3'], // p/MLB20322393
  B0DRW5TL43: [229.90, '1eDxwRV'], // p/MLB52435483, 21% acima
  B0CGY9Q4ZW: [134.90, '1Rg11Dh'], // p/MLB29504063
  B000H5V08E: [166.40, '1Kzc8q5'], // p/MLB2109710640
  B000088T2Q: [168.60, '1fvWhQt'], // p/MLB2099663709, 22% acima
  B06Y44T6FX: [270, '2RDquJB'], // p/MLB19333270
  B0785S55QQ: [299, '1nYyuTe'], // p/MLB18062496
  B0H5BWL5QM: [135, '2ncBqvr'], // p/MLB2113320990, mesma foto
  B0BX8W9SPW: [482, '29uAV6v'], // p/MLB22962407
  B0BLJ4FDT4: [78.99, '19HXbZd'], // p/MLB22621537
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-24' }]));
