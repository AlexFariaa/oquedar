// Mercado Livre, 24/12/2026 (busca com a conta de afiliada, uma aba, com pausas). ASIN -> [preço, código meli.la].
// Links meli.la do gerador em lote, etiqueta annayurigheorghiu. Só o mesmo produto (marca e modelo), até 40% acima da Amazon.
// Sem ML, com o motivo:
// B0FPTL27ZG almofada de pescoço, B09ZP45DHS chapéu feminino, B0BJTS3NWW cachecol Calvin & Olivia, B0HFV4F1DF kit de frascos,
// B0F9B6L31Y kit segunda pele, B09KBZ6MGJ luvas, B07M9MJMKY chapéu de palha, B0D5M9XYQ3 gorro/cachecol/luvas: nenhum igual em 48 resultados por busca
// B0CCBRKYQV nécessaire de couro: só de outras marcas
// B0CN1CLQVJ máscara Moeaseii, B0CH85M6S2 Bagsmart, B0C6B6T7VC Pavilia, B095S4K3JH álbum 432, B0DDT1FDDZ Homespon: só anúncio internacional
// B0G4SL3W21 Kindle: só internacional com vendas (R$ 1.044); nacional sem vendas ou R$ 1.499 (67% acima)
// 8566642465 Pilar: R$ 58,88 (54% acima)
// B08T217VRQ mapa Unlocked: só no tamanho 94x60 (R$ 227)
// B0C4X5D2RD Insmeer 50 latas: só outros modelos da marca
const L = {
  B07MVJL42N: [58, '2TTTADx'], // MLB-1162201517, médio; escolher a cor Marrom café na página
  B0D67TV9LB: [94.99, '11xkRJz'], // p/MLB62770034
  B0BM3W3YNG: [93.19, '2ZkzxKu'], // p/MLB51383881, loja oficial Brasile
  B08SW8JWV3: [49.99, '2Es4ak1'], // p/MLB33997966, loja oficial Decathlon, azul com borda laranja
  B0DH2B5RD9: [109.99, '2z3NaA6'], // up/MLBU5487499894, marca Romantic Crown; R$ 101,19 no Pix
  B0DCP88ZLQ: [127.49, '2ZeB4v8'], // p/MLB39349297
  B07DQBC6NH: [124.99, '2KQdC9X'], // p/MLB28829299
  B0GJTWBNY7: [240, '22Pu64H'], // p/MLB83740142, 1 unidade
  B0CZ9M6X8Q: [239, '2gWi6VC'], // p/MLB72899627, loja oficial Anker, preço com cupom da página
  B08HMWZBXC: [459, '2Qjpmy1'], // p/MLB18278193, loja oficial Soundcore, preço com cupom da página
  B0CX5B4N1N: [304, '2KsLxgA'], // p/MLB36341302, azul
  B0BX8XKNYK: [462.28, '23DgD7A'], // p/MLB27360661, o mesmo do post de homem de 60 anos
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-24' }]));
