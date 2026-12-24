// Shopee, 24/12/2026 (API do portal de afiliados, 5 s entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Anúncio mais de ~40% acima da Amazon, internacional ou sem vendas ficou de fora; item sem marca só quando a foto é a mesma.
// Sem Shopee: B0DRW5TL43 LEGO Porsche (R$ 269,90, 42% acima); B0CGY3FHDR LEGO Câmera Retrô (R$ 176,15, 55% acima); B0CLMCHCJS Bloqueio (R$ 67,99, 51% acima);
// B0B78424R4 One Piece (R$ 66,99, 79% acima); B0DLJD5K46 bola Trionda Training (R$ 349,90); 6555648309 Britânica vol. 1 (R$ 119,70, 52% acima; o de R$ 107,90 é o vol. 2);
// B07YZQ66S6 The Mind (R$ 59 sem a marca Asmodee; os outros são Extreme ou só a caixa); B0D4J7WYF3 microscópio (caixa Polilab, não a Educaplay do post);
// B076H4QDNN globo (outro mapa); B0DV6T6XHR patins (outros modelos); B0H5BWL5QM química, B0DFXGRM4L walkie-talkie, B07Q1GHB5X binóculo e B0FKG8FTYY relógio (nenhum com vendas)
const L = {
  B0CGY1Q3YP: [299.90, '7Kza238P40'], // 1 vendido
  B0CGY9Q4ZW: [154.90, '7VJ0EM7lj3'], // 2
  B0BLJ4FDT4: [103.99, '7fcQQf78O6'], // 549
  B077PLGRBY: [96.99, '7pvqcy6V39'], // 180
  B07D64K7BH: [111.99, '80FGpH5riC'], // 57
  B06Y44T6FX: [342.90, '5VXvqhsZmG'], // 828
  8543108667: [78.99, '5LEVeOtD7F'], // 177
  6555114746: [60.08, '5qAmFJrJ6M'], // 841, 39% acima
  8574067547: [56.30, '5frM30rwRL'], // 22
  B0785S55QQ: [309, '50bfFmuTnE'], // 278
  B08DPYNFW9: [54.90, '2qXAfoxr4G'], // 4
  B076X7CZS2: [159.90, '2gDkTVyUPF'], // 9, 39% acima
  B07G87482Q: [115.90, '3BA14QwaOM'], // 460
  B0BX8W9SPW: [489, '30qas7xDjL'], // mais de mil
  B000H5V08E: [197.30, '4qIF3UqF0i'], // 3
  B000088T2Q: [175.99, '6Ancdxc1yP'], // 1
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-24' }]));
