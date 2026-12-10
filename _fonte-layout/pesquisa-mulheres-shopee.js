// Shopee, 09-10/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Post de presentes até R$ 100: anúncio mais de ~30% acima da Amazon ficou de fora. 8: "Robe Hobby Roupão Renda Luxo Dakota". 25: mesmo modelo da foto (bolsa de aba curva). 37: loja não oficial com 311 vendas (a oficial custa R$ 135,90).
// Sem Shopee: 4, 11, 13, 15, 17, 18, 23, 26, 30, 35, 38, 39 (genéricos sem marca, modelo não confirmável); 1 Eachy (só internacional, R$ 124+); 2 Lomiss (só piercing de titânio); 3 Wolff Ice (não há a branca; outras cores a R$ 57+); 5 Songmics (R$ 69,99, 95% acima); 6 Labotrat banho de lua, 24 Minerva, 27 Lorena Willibags, 28 Lavenderi, 32 Orgânica Banho Diário, 33 NY Threads, 34 Bestshe, 36 Idea Velas Spa Day (não achados); 7 Santo Estillo (outros modelos); 10 kit Willibags (R$ 69,90, 50% acima); 12 LYOR Explorer (R$ 79,99, 58% acima); 14 planner ACOTAR (outra loja, 3 vendas); 20 Cuté Woman (R$ 78,90, 31% acima); 22 Granado Terrapeutics 230 ml (R$ 116,90); 29 Nine West (só outro modelo a R$ 200); 31 Gabriela Sabatini 60 ml (R$ 99, 31% acima).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-10',
8: s(37.85, '9fN7LWiyYm', 6000),
9: s(55.92, '9pgXXpiLDp', 40),
16: s(59.90, '9KkGwukFEk', 90),
19: s(67.00, '9V3h9Djbtn', 5000),
21: s(57.80, '11591bFy9A', 39),
25: s(69.50, '6L6fNRCSNT', 275),
37: s(99.99, '9V3h9G0Ox6', 311) };
