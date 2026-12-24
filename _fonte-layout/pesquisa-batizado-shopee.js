// Shopee, 24/12/2026 (API do portal de afiliados, 5 s entre buscas; fotos conferidas contra a Amazon; links pelo "Link personalizado"). O portal pediu login e, depois das buscas, uma verificação de tráfego; a A.G. liberou as duas. n (ordem de post.json) -> [preço, link curto, vendidos]
// Anúncio mais de ~40% acima da Amazon ou sem vendas ficou de fora. Itens sem marca só entraram quando a foto é a mesma do produto (luminária sem pombas, almofada, imagem do anjo).
// Sem Shopee: 3 álbum Paulinas (só um anúncio sem vendas, o dobro); 6 box Primeiro Tesouro (75% acima ou mais); 12 terço com caixinha (só outros modelos de caixinha); 14 O Álbum do Meu Batismo (não achado); 19 Le Petit (60% acima); 21 colar, 23 My First Rosary, 27 pulseira Tony & Sandy, 29 cruz de parede, 30 caixa cápsula do tempo, 31 cofrinho Pearhead, 32 porta-retrato, 33 macacão, 34 quadro do anjo, 36 kit de batismo, 37 kit de pegada e 39 carrossel (nenhum anúncio igual com vendas na faixa de preço); 24 sapatilha, 25 medalha de berço e 38 vestido (só outros modelos).
const s = (p, c, v) => [p, 'https://s.shopee.com.br/' + c, v];
module.exports = { data: '2026-12-24',
1: s(12.63, '80FGmOOtUA', 10000),
2: s(54, '8AYgyhOG9D', 322),
4: s(29.9, '907nyEL5SO', 395),
5: s(55.9, '9AREAXKS7R', 45),
7: s(12.59, '8fUxZcMM8M', 2000),
8: s(38.67, 'AKdBYhOPGl', 3000),
9: s(44.99, '9V44ZARZxc', 197),
10: s(45.9, '9KkeMrSDIb', 1000),
11: s(69.57, '9pguxmQJHi', 2),
13: s(78.99, '9fNUlTQwch', 342),
15: s(113, '6L72nMqqEp', 5),
16: s(116.9, '6q3JOHowDw', 32),
17: s(99, '6fjtBypZYv', 232),
18: s(97.9, '7Ag9mtnfY2', 3),
20: s(99.9, '70MjaaoIt1', 5),
22: s(65.9, '70MjabVt96', 13),
26: s(92.5, '7Ag9muVFo9', 624),
28: s(119.9, '6fjtBzX9p4', 617),
35: s(243.9, '6q3JOIWWU7', 9) };
