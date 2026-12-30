// Shopee, 29/12/2026 (API do portal de afiliados, pausas entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Só anúncios com vendas, do mesmo produto e até 40% acima da Amazon; item sem marca só quando a foto é a mesma. Os outros 22 ficaram sem Shopee.
const L = {
  B0GL4H337K: [94.5, '8VBfd2ww8x'],
  B0B61RX5WS: [99, '8fV5pLwIo0'],
  B0HTCMMZQG: [36.99, '8poW1evfT3'], // o anúncio tem várias cores: escolher o coração azul
  B0DJC467R6: [45.91, '907wDxv286'],
  B09HD3BYWV: [42.99, '9ARMQGuOn9'],
  B00RIZHZEE: [99.99, '4qINGL1Dgb'],
  B0F2GWLXP5: [79.99, '50bnSe0aLe'],
  B0FBSLDV6Y: [46, '5AvDewzx0h'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-29' }]));
