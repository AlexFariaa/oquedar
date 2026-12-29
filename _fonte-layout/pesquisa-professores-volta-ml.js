// Mercado Livre, 29/12/2026 (buscas no Chrome, fotos comparadas com a Amazon; links pelo gerador de afiliados). ASIN -> lojas.ml
// Entram só anúncios nacionais, com vendas, do mesmo produto e até 40% acima da Amazon; item sem marca só quando a foto é a mesma.
// Sem Mercado Livre: canecas LYOR (54% acima), Granado Terrapeutics (só outra fragrância), bolsa Jacki (só outra cor ou modelo),
// caneca Lágrimas (alça de outra cor), caderneta, kit Giovanna Baby (65% acima ou sem vendas), 12 cremes, copo térmico, planner Cicero,
// porta-crachá, difusor, porta-retrato (indisponível ou 40%+ acima), velas, estojo, marcadores, kit 4 professores,
// porta-joias SONGMICS (só internacional) e Contigo Street.
const L = {
  B0F8KD3YGQ: [49.9, '2d4cEt6'],
  B07QNZK1T9: [76.9, '2ZVbMXZ'],
  '8543102723': [41.03, '1PYmrnX'],
  B0DNTYZ1P4: [36.56, '2onv3Wo'],
  B0DD8SP4X7: [52.9, '2VHBySn'],
  B0HL76VMSX: [59.9, '2sU18ER'],
  B08WLKJ48S: [41, '215H6Aq'],
  B07FFKS5KH: [89.9, '1zjL2Up'],
  B0CFST9GMH: [29.94, '2qBp9PV'], // variação Galáxia
  B09JLJGDNH: [40.7, '1KiTH7T'],
  B0FNQZC41Q: [39.49, '2f187PE'],
  B08J8H9TKW: [38.97, '32wYTJ4'],
};
module.exports = Object.fromEntries(Object.entries(L).map(([a, [preco, c]]) => [a, { url: 'https://meli.la/' + c, preco, verificado: '2026-12-29' }]));
