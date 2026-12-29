// Shopee, 29/12/2026 (API do portal de afiliados, 5 s entre buscas; fotos comparadas com a Amazon; links pelo "Link personalizado"). ASIN -> lojas.shopee
// Entram só anúncios nacionais, com vendas, do mesmo produto e até 40% acima da Amazon; item sem marca só quando a foto é a mesma.
// Sem Shopee: livro Pais brilhantes (só outra edição), Granado Terrapeutics, porta-canetas, bolsa Jacki (só outras cores), caneca Lágrimas,
// caderneta, kit Giovanna Baby, 12 cremes, planner Cicero, porta-crachá, difusor, kit de banho, velas, estojo, kit Fiorucci, marcadores,
// kit 4 professores, porta-joias SONGMICS (só outro modelo) e Contigo Street.
const L = {
  B0F8KD3YGQ: [50, '20yBd4nA1Q'],
  B07QNZK1T9: [79.8, '2BHbpNmWgT'],
  B0DKQXSHJT: [32, '2Lb21gltLW'],
  B0DTT2ZMRN: [39.99, '2VuSDzlG0Z'],
  B0DD8SP4X7: [46.26, '1LiUpqphNM'],
  B079T3663G: [40.3, 'AUwjkigS7z'], // Wolff 10 x 15 cm
  B0HL76VMSX: [69.99, '5LEdbE07c0'],
  B08WLKJ48S: [52.99, '5VY3nWzUH3'],
  B0CFST9GMH: [19.99, '5frTzpyqw6'], // escolher a opção Galáxia
  B0FNQZC41Q: [44.9, '5qAuC8yDb9'],
  B08J8H9TKW: [42.97, '6AnkamEYZL'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://s.shopee.com.br/' + c, preco, verificado: '2026-12-29' }]));
