// Shopee, 09/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Post de presentes baratos: anúncio mais de ~30% acima da Amazon ficou de fora. 15: Lindor Singles branco 100 g da loja oficial Lindt (o mesmo tablete da Amazon). 17: loja Romantic Crown, preço do 1,2 L (o de 600 ml custa R$ 39,99). 20: C11decor, revenda Geguton, mesmo "Filme ou Série".
// Sem Shopee: 1, 2, 4, 6, 7, 10, 18, 28 (genéricos sem marca, modelo não confirmável); 3 Easy Drinks Cosmopolitan (R$ 39,90, 33% acima); 5 Biblioteca Estoica vol. I (a partir de R$ 70,88; o de R$ 35,90 é o vol. II); 8 Fiorucci (R$ 79,90, sem vendas); 9 Diário do Peregrino (R$ 52,90, 43% acima); 12 Hábitos Atômicos (a partir de R$ 59,90, quase sem vendas); 13 Contigo Matterhorn (R$ 59,90, 43% acima); 14 porta-retrato Mart (outros modelos, sem vendas); 19 kit Eudora Natal 26 (R$ 63,17, sem vendas); 22 Jú Folheados, 23 Idea Velas Italian Gelato, 24 BEMMY (nenhum anúncio); 26 Beauty Friends kit 6 (outra linha, Vanedo, sem vendas); 29 kit pés Granado Pink (a partir de R$ 105, 33% acima); 30 i2GO (só o Essential Sound, outro modelo, ou o Sound Go a R$ 120 sem vendas); 31 Stanley Stacking (R$ 90,87 com 1 venda em loja sem histórico, ou R$ 159); 32 Natura Tododia Cereja e Avelã (só outros kits); 33 Human (R$ 105,90 sem vendas ou R$ 125,90); 34 Kopenhagen Degradê Duo (R$ 170, sem vendas).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-09',
11: s(49.90, '9V3h1kPVUB', 1),
15: s(44.09, 'AKco1HMKnM', 744),
16: s(50.30, 'AUwEDaLhSP', 13),
17: s(49.99, '9zzxcfNbTK', 80000),
20: s(45.97, 'AAJNoyMy8N', 90),
21: s(59.25, '30qDHprqNv', 1000),
25: s(58.99, '3VmTskpwN2', 112),
27: s(59.99, '3LT3gRqZi1', 34) };
