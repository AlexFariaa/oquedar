// Mercado Livre, 10/12/2026 (busca com a conta de afiliada, 1 por vez com a página aberta; links pelo gerador em lote). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Anúncio mais de ~40% acima da Amazon ficou de fora. Itens sem marca só entraram quando a foto do anúncio é a mesma do produto (capacho, mochila, aparador, caneca). Os 13 links conferidos até o produto na página da etiqueta.
// 1: mesmo desenho; o anúncio é o de alça/interior verde, com +5 vendidos. 27: o anúncio da loja oficial Newpet.
// Sem ML: 4 meias (o mesmo kit está 56% acima), 24 pantufa (o mesmo modelo é internacional); 9 colar, 11 almofada, 14 quadrinhos, 18 bolsa de lona, 19 luminária, 21 pijama, 22 vaso, 23 pulseira, 25 porta-joias, 26 e 32 nécessaires, 29 caneca com gatinho no fundo, 35 relógio, 36 casinha cama e 37 garrafa (nas buscas, só outros modelos ou estampas); 16 caixa presente (só outros kits); 5 porta-anéis Lependor, 20 mousepad Britimes e 28 manta Sleepwish (não achados); 30 quebra-cabeça Cross & Glory (só outros desenhos da marca); 31 cama arranhador Conlun (só outras marcas); 34 poleiro Zakkart e 39 Razer Kitty Ears V2 (só internacional); 10 caneca "Gente legal tem gato" (o mesmo desenho está 45% acima ou mais); 33 LEGO 40813 (quase o dobro); 38 arranhador Feandrea 84 cm (83% acima).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-10',
1: m(39.67, '1TQAFS8', 'Livros, Café e Gatos, mesmo desenho, +5 vendidos'),
2: m(67, '2y3jqE5', 'Capacho Gato Preto 60x40, mesmo desenho, +25 vendidos'),
3: m(40, '1Pj548r', 'Intrínseca, +1000 vendidos'),
6: m(74, '2wXBW8a', 'PaperGames, +1000 vendidos, 23% acima'),
7: m(72.99, '1CbZxBn', 'Mochila astronauta preta, mesmo modelo, +1000 vendidos'),
8: m(37, '1SStNrE', 'Aparador gato em madeira preta, mesmo modelo, +500 vendidos'),
12: m(53, '1o2611B', 'Alfaguara, +5 mil vendidos'),
13: m(71, '2UasntP', 'Asmodee, jogo de cartas original'),
15: m(69, '18CyPf8', 'Jackson Galaxy, +100 vendidos, 25% acima'),
17: m(78, '1sgxPQk', 'Newpet varinha automática de porta, +500 vendidos'),
27: m(129, '2zeuGkR', 'Newpet fonte inox 3 L, +10 mil vendidos'),
40: m(186, '2fXwvPG', 'Newpet comedouro 4 L com voz e app, +1000 vendidos'),
41: m(1076, '2BS87ZY', 'LEGO Ideas 21349, +100 vendidos') };
