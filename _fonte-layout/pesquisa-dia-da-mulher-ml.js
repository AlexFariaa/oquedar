// Mercado Livre, 29/12/2026 (busca com a conta de afiliada, uma aba, pausas; fotos comparadas com a Amazon). ASIN -> [preço, código meli.la].
// Links do gerador em lote, etiqueta annayurigheorghiu. Só o mesmo produto, com vendas, nacional e até 40% acima da Amazon.
// Os outros 18 ficaram sem ML: só outro modelo, tamanho, cor ou estampa. Porta-joias LYOR (B0FXXVYGH4): recusado pelo programa de afiliados.
const L = {
  B0GL4H337K: [79.69, '2gSiRWB'],
  B0B61RX5WS: [77.9, '33weSLS'],
  B0HTCMMZQG: [39.53, '1SYZozF'],
  B0FNRV1Z13: [39.9, '2jjokxp'],
  B0GYQ6NYPN: [57.09, '1wXmry7'],
  '6555648805': [40.2, '1jct4QU'],
  B0FBSLDV6Y: [48.9, '1zpoqs6'],
  B0FNRXHL41: [98.69, '2EfbmvR'],
  B0F2GWLXP5: [84.69, '1159T1o'],
  B00RIZHZEE: [99.9, '1WLKScf'],
  B0DJC467R6: [41.99, '2hAHSme'],
  B09HD3BYWV: [55.96, '32Po8kh'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-29' }]));
