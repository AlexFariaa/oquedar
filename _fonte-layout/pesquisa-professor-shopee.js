// Shopee, 08/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (professor-lista) -> [preço, link curto, vendidos]
// Parecidos: 5 (Flores Delicadas romântica), 7 (Clássico, Chapada de Minas e Arara), 8 (Crown King com gravação de nome).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-08',
1: s(56, '2BH3jATorp', 348),
2: s(48, '2LaTvTTBWs', 66),
5: s(47, '2Vtu7mSYBv', 298),
7: s(75, '1LhwjdWzYi', 1000),
8: s(80, '1W1MvwWMDl', 247),
10: s(134, 'LpPXsLzao', 40),
13: s(117, 'W8pkBLMFr', 251),
15: s(180, '20xdWwFeDA', 9000),
16: s(139, '2BH3jFF0sD', 295) };
