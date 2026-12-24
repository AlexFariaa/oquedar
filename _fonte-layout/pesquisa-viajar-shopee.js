// Shopee, 24/12/2026 (API do portal de afiliados, 6 a 9 s entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Entram só anúncios nacionais, com vendas, do mesmo produto e até 40% acima da Amazon; item sem marca só quando a foto é a mesma.
// Sem Shopee:
//   mais de 40% acima da Amazon: B0DCP88ZLQ adaptador Gshield (150,70, 44% acima; o de 60,99 é outro modelo, sem USB), B0BX8XKNYK Instax branca (712)
//   só do exterior ou sem vendas: B0CN1CLQVJ máscara Moeaseii, B0CH85M6S2 Bagsmart, B0C6B6T7VC Pavilia (só nécessaires)
//   outra versão: B0G4SL3W21 Kindle (o de 845,58 é o modelo de 2024, o do post é o novo), B0GJTWBNY7 AirTag (original por 899; os baratos são imitação)
//   marca não encontrada: B0BM3W3YNG Brasile, B08T217VRQ mapa Unlocked, B0CZ9M6X8Q Anker 10.000 com cabo, B0BJTS3NWW Calvin & Olivia, B0DDT1FDDZ Homespon
//   sem marca e com foto diferente: B0D67TV9LB kit de mala (parecido, 79,90), B07MVJL42N diário, B0FPTL27ZG almofada, B09ZP45DHS chapéu feminino, B0HFV4F1DF frascos,
//   B0F9B6L31Y segunda pele, B09KBZ6MGJ luvas, B07M9MJMKY chapéu de palha, B0CCBRKYQV nécessaire de couro, B0D5M9XYQ3 gorro/cachecol/luvas, B095S4K3JH álbum de 432 fotos
const L = {
  B0DH2B5RD9: [109.99, '3qPhyb54Pu'], // Romantic Crown bege, 90 mil vendidos; 104,50 no Pix
  B0C4X5D2RD: [179, '3g6HmI5hkt'], // Insmeer 50 latas, Preto Azul, 427 vendidos; 170,05 no Pix
  B07DQBC6NH: [131.99, '6fjtLnuHfU'], // Ugreen cinza, 24 vendidos; 125,40 no Pix
  B08HMWZBXC: [349.90, '6q3JY6teKX'], // Q30 preto, 807 vendidos; 332,41 no Pix
  B0CX5B4N1N: [384.90, '70MjkPt0za'], // JBL Go 4 azul, 1 vendido; 365,66 no Pix (24% acima)
  8566642465: [42, '9V44j2VUUp'], // Caderno da Pilar, 16 vendidos
  B08SW8JWV3: [54.80, '907o87XOVk'], // Nabaiji 80x130, cor AZUL G, 8 mil vendidos
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-24' }]));
