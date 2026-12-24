// Mercado Livre, 24/12/2026 (busca com a conta de afiliada, 1 por vez com pausas, lendo o HTML da página de resultados; links pelo gerador em lote, etiqueta annayurigheorghiu). n (ordem de post.json) -> [preço da busca, link meli.la, nota, avaliações, obs]. Nota não lida.
// Anúncio mais de ~40% acima da Amazon, internacional ou sem vendas ficou de fora. Itens sem marca só entraram quando a foto do anúncio é a mesma do produto (almofada, imagem do anjo, boneca).
// Sem ML: 3 álbum Paulinas (R$ 92,50 sem vendas, o dobro); 4 luminária de cristal (só o globo com pombas, outro desenho); 6 box Primeiro Tesouro (58% acima); 12 terço com caixinha (só outros modelos de caixinha); 15 brinco Rommanel 523201 (sem vendas, 28% a 53% acima); 19 Le Petit (61% acima); 20 boneca Zip (sem vendas); 21 colar, 23 My First Rosary, 29 cruz de parede, 32 porta-retrato, 37 kit de pegada e 39 carrossel (só internacional ou outros modelos); 24 sapatilha, 25 medalha de berço, 33 macacão, 36 kit de batismo e 38 vestido (só outros modelos); 27 pulseira Tony & Sandy (só internacional, sem vendas); 30 caixa cápsula do tempo e 31 cofrinho Pearhead (não achados); 34 quadro do anjo (sem vendas).
const m = (p, c, obs = '') => [p, 'https://meli.la/' + c, null, 0, obs];
module.exports = { data: '2026-12-24',
1: m(11.5, '2jZtZrE', 'Todolivro/Brasileitura, Bíblia do Bebê, +500 vendidos'),
2: m(41.1, '2Q8cW5S', 'Buba naninha leãozinho, +5 mil vendidos'),
5: m(60.2, '2os1BGH', 'Tramontina 5 peças com estojo, mesma foto, +50 vendidos, 22% acima'),
7: m(19.9, '2jkxPmk', 'Almofada de Nossa Senhora, mesmo desenho, +500 vendidos'),
8: m(37.92, '1TGVRLE', 'Adijomar Baby Rex, +500 vendidos'),
9: m(44.87, '1GUDtMp', 'Thomas Nelson, +1000 vendidos, 30% acima'),
10: m(44.29, '2YJhz1R', 'Milk Little Baby Primeira Oração, +50 mil vendidos'),
11: m(44.06, '1CXGzaT', 'Todolivro maletinha, +100 vendidos'),
13: m(72.9, '23G4Fs6', 'Papi Mami Bichuus forrada com capuz, +1000 vendidos'),
14: m(69.27, '33XpmmR', 'VR Editora, +100 vendidos'),
16: m(95.48, '2XH5UJZ', 'Buba Ursinho que Reza azul, mesma foto, +5 mil vendidos'),
17: m(109, '11PHAE4', 'Anjo da Guarda resina 20 cm, mesma foto, +100 vendidos'),
18: m(117.2, '1nDmFLB', 'Natura Mamãe e Bebê 3 miniaturas, +50 vendidos, 26% acima'),
22: m(75, '1d6jQha', 'Buba manta com naninha ovelhinha rosa 7832, +25 vendidos'),
26: m(129.9, '2ExTZDn', 'Maral Arca de Noé, +500 vendidos, 21% acima'),
28: m(128, '23EQipt', 'Buba Ursinho que Reza rosa, +1000 vendidos, 19% acima'),
35: m(237.6, '1ifWpjW', 'Rommanel 551583, +25 vendidos') };
