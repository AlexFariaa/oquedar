// Shopee, 29/12/2026 (API do portal de afiliados, 6 s entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Entram só anúncios nacionais, com vendas, do mesmo produto e até 40% acima da Amazon.
// Sem Shopee: livro de banho Amiguinhos, álbum Cícero, kit de pegada com moldura (o que há é outro kit), cubo Mercotoys,
// kit Mustela, carrinho de atividades Buba, livro Selva, toalha Papi, cubos Toyster e cubo 7 em 1 Buba (só outro modelo).
const L = {
  B0DFMX9RHP: [182.9, '6fk0cvPYA8'], B0083F2XDQ: [132, '6q3QpEOupB'], B07NDCGFR4: [199, '70Mr1XOHUE'], B07PXN3S35: [50.51, '7AgHDqNe9H'], B0C5P24MFM: [169.9, '60UJphS5W4'],
  B088HWJNLK: [63.9, '1D6gh1Ngh'], 6561262131: [34.09, '1BP44pwwJw'], B07DD65NGG: [159, '115dsWxZev'], B07QBJBHQ9: [59.9, 'qmDgDyCzu'], B0FNGD2NG4: [292, 'gSnTuyqKt'],
  6556541168: [49.55, '1W1uTSiY55'], B00SO7H0BS: [114.9, '2Lb1SzfNOG'], B0CGF7NP5M: [57.9, '2VuRfIek3J'], B09CLT95YJ: [42.79, '20yB4Nge4E'], B0GG4XQ1SF: [76.51, '2BHbGgg0jH'],
  B0CX2VRHKJ: [145, 'qmDgFSbRx'], B08TT7686G: [84.9, '115dsYRy70'], B0DVCFLYDP: [74.99, '1BP44rRKm3'], B077PZ6L7C: [264.9, '1D6giVm8q'], B0CGVN1X9T: [26.6, 'BWWt1V8nt'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-29' }]));
