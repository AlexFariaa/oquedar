// Mercado Livre, 28 e 29/12/2026 (busca na conta de afiliada; fotos comparadas com a Amazon). ASIN -> [preço, código meli.la].
// Links meli.la do gerador em lote, etiqueta annayurigheorghiu. Só o mesmo produto, até 40% acima da Amazon e com vendas.
// Sem ML: livros de banho e de tocar e sentir, box de livros, pescaria, bola, kit de pegada, cubo Mercotoys, Mustela,
// toalha Papi astronauta, kit refeição Buba e apoiador Zebra (nenhum igual, ou mais de 40% acima).
const L = {
  B0DFMX9RHP: [171, '2RfgLJX'], B0083F2XDQ: [123.99, '2xEv19j'], B07NDCGFR4: [259.23, '1MdQYfk'], B0D7DKWKBK: [168.5, '1RTPYEC'],
  B0C5P24MFM: [199.9, '2PT1T2b'], B088HWJNLK: [61.38, '2tsrX2k'], B07DD65NGG: [138.01, '2y6dxxd'], B0FNGD2NG4: [382, '1xvqjQr'],
  6556541168: [46.21, '2GACDAz'], B00SO7H0BS: [125.13, '1MxYLve'], B0CGF7NP5M: [53.48, '16fRKQD'], B09CLT95YJ: [43.77, '17Rcgiy'],
  B0GG4XQ1SF: [96.03, '1dwfzw3'], B0DH9WGZRV: [158, '1dZ7vLy'], B0CX2VRHKJ: [130.14, '2qDsPPL'], B08TT7686G: [73.62, '1Ge2UfM'],
  B07849WZSJ: [46.54, '2nKuw3A'], B0CGVN1X9T: [19.35, '1KaiBip'], B0CGF75XZB: [148.41, '1Ry6TAg'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-28' }]));
