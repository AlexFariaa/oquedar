// Shopee, 10/12/2026 (API do portal de afiliados, 5 s entre buscas, sem verificação; links pelo "Link personalizado"). n (ordem de post.json) -> [preço, link curto, vendidos]
// Anúncio mais de ~40% acima da Amazon ficou de fora. Fotos conferidas nos 7. Os 7 links conferidos até o produto com an_18314191071.
// 4 e 18: só 1 venda cada. 29: 3 vendas. 5: 38% acima.
// Sem Shopee: 3, 9, 13, 14, 15 e 17 (genéricos sem marca, modelo não confirmável); 2 A Biblioteca da Meia-Noite (sem vendas e 44% acima, ou 70%+ acima); 11 Queime depois de escrever (80%+ acima); 10 aparador Geguton Árvore (só a versão preta ou outro desenho; a do post é a colorida); 23 capa de tecido Amazon (só a do Paperwhite de 11ª geração); 24 Stanley Camp 350 ml verde (sem vendas, mais que o dobro); 30 book nook Cutebee Morita-Ya (só outros cenários); 32 Kindle 2026 (só o modelo 2024); 33 Kindle Colorsoft (63% acima); 7 Bemmy, 12 Amazon Basics, 16 Readaeer, 19 ELII, 20 HoYiXi, 21 Vasagle, 22 Tilisma, 25 LParkin, 26 Oracer, 27 luminária TechLed, 28 Pavilia e 31 Flippy (nenhum anúncio).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-10',
1: s(10.90, 'AUwEtQUCnx', 538),
4: s(46.49, '9zzyIVW6os', 1),
5: s(55.53, 'AAJOUoVTTv', 249),
6: s(30.90, '9fN7ttXNUq', 3000),
8: s(53.01, '9pgY6CWk9t', 629),
18: s(96.99, '8KrkJT6mNR', 1),
29: s(264.00, '8AYK7A7PiQ', 3) };
