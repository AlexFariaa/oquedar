// Monta conteudo/posts/presente-para-menino-de-9-anos/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 24/12/2026 (Playwright): pesquisa-menino-9-anos-candidatos.json.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-menino-de-9-anos', HOJE = '2026-12-24', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-menino-9-anos-candidatos.json').itens.map(x => [x.asin, x]));
const TX = require('./textos-menino-9-anos.js');
const opc = f => fs.existsSync(path.join(__dirname, f)) ? require('./' + f) : {};
const ML = opc('pesquisa-menino-9-anos-ml.js'), SH = opc('pesquisa-menino-9-anos-shopee.js');
// asin|foto|nome|tags|prós|contra|alt|modo da foto
const D = Object.fromEntries(`B0B78424R4|elka-kit-desenho-one-piece|Kit de desenho One Piece|Arte,Anime|Bem em conta;Ótimo para fã da série|Papel extra faz falta|Caixa do kit de desenho One Piece da Elka, presente para menino de 9 anos que gosta de desenhar
B0CLMCHCJS|grow-jogo-bloqueio|Jogo de estratégia Bloqueio|Tabuleiro,Estratégia|Regra simples;Partidas rápidas|Melhor com quem gosta de pensar|Jogo de tabuleiro Bloqueio da Grow com barreiras e peões
6555114746|narnia-leao-feiticeira-guarda-roupa-luxo|Livro As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-roupa|Leitura,Fantasia|Clássico;Edição bonita|Pode pedir leitura junto|Capa da edição de luxo de As Crônicas de Nárnia com Aslam
B07YZQ66S6|asmodee-the-mind-jogo-de-cartas|Jogo de cartas The Mind|Cartas,Cooperativo|Todos no mesmo time;Fácil de levar|Precisa de concentração|Caixa do jogo de cartas cooperativo The Mind
8574067547|livro-capitao-cueca-volume-1|Livro As Aventuras do Capitão Cueca, volume 1|Leitura,Humor|Muito engraçado;Cheio de desenhos|Leitura rápida|Capa colorida do livro As Aventuras do Capitão Cueca volume 1
B08DPYNFW9|junges-xadrez-damas-ludo-trilha-madeira|Jogo de xadrez, damas, ludo e trilha em madeira|Tabuleiro,Clássico|Quatro jogos em um;Dura anos|Peças pequenas para guardar|Jogo Junges em madeira com xadrez, damas, ludo e trilha
8543108667|manual-do-mundo-grande-livro-de-ciencias|O Grande Livro de Ciências do Manual do Mundo|Ciência,Estudo|Explica sem complicar;Ajuda na escola|Tem bastante texto|Capa verde de O Grande Livro de Ciências do Manual do Mundo
B077PLGRBY|estrela-jogo-detetive-com-aplicativo|Jogo Detetive com aplicativo|Tabuleiro,Mistério|Clássico da família;Tem aplicativo|Melhor com mais gente|Jogo de tabuleiro Detetive da Estrela, presente para menino de 9 anos
6555648309|enciclopedia-britanica-para-curiosos-volume-1|Enciclopédia Britânica para Curiosos, volume 1|Leitura,Curiosidades|Muita imagem;Boa para folhear junto|Livro grande para levar na mochila|Capa azul da Enciclopédia Britânica para Curiosos volume 1
B07G87482Q|makanu-ukulele-soprano-com-capa-e-afinador|Ukulele soprano Makanu com capa e afinador|Música,Iniciante|Vem completo;Tamanho bom para criança|Pede um pouco de treino|Ukulele soprano Makanu preto com capa, palhetas e afinador
B0BLJ4FDT4|lego-creator-onibus-espacial-3-em-1|LEGO Creator Ônibus Espacial 3 em 1|Montar,Espaço|Três montagens;Preço bom para LEGO|Monta uma versão por vez|LEGO Creator Ônibus Espacial 3 em 1 com satélite
B076X7CZS2|dm-toys-tabela-de-basquete-regulavel|Tabela de basquete com altura regulável|Esporte,Movimento|Cresce com a criança;Vem com bola|Precisa de espaço|Tabela de basquete infantil DM Toys com altura regulável, bola e bomba
B0D4J7WYF3|polibrinq-microscopio-infantil|Microscópio infantil Polibrinq|Ciência,Descoberta|Desperta a curiosidade;Fácil de começar|É de brinquedo, não profissional|Microscópio infantil Polibrinq na embalagem, presente educativo para menino
B07D64K7BH|grow-kit-de-magicas|Kit de mágicas Grow|Criativo,Apresentação|Ajuda na timidez;Vários truques|Exige treino|Maleta do Kit de Mágicas Grow com cartas e acessórios
B0CGY3FHDR|lego-creator-camera-retro-3-em-1|LEGO Creator Câmera Retrô 3 em 1|Montar,Criatividade|Foge do óbvio;Bonita na estante|Não tira foto de verdade|LEGO Creator Câmera Retrô 3 em 1 com filme e alça coloridos
B0FKG8FTYY|ckv-relogio-infantil-a-prova-dagua|Relógio infantil à prova d'água CKV|Dia a dia,Autonomia|Ajuda a ler as horas;Aguenta a rotina|Visual mais infantil|Relógio infantil de ponteiros CKV azul-claro à prova d'água
B0H5BWL5QM|kit-experimentos-quimica-infantil|Kit de experimentos de química|Ciência,Experiências|Muitas ideias para testar;Rende fins de semana|Só com adulto por perto|Kit infantil de experimentos de química com tubos coloridos, presente para menino de 9 anos curioso|foto
B0DLJD5K46|adidas-bola-trionda-copa-2026|Bola Adidas Trionda|Futebol,Ar livre|Desenho da Copa;Uso certo|Confira o tamanho usado no treino|Bola de futebol Adidas Trionda da Copa em branco, azul, verde e vermelho
B0CGY9Q4ZW|lego-creator-dragao-vermelho-3-em-1|LEGO Creator Dragão Vermelho 3 em 1|Montar,Fantasia|Vira outras criaturas;Dá para fazer pose|Monta uma versão por vez|LEGO Creator Dragão Vermelho 3 em 1 montado ao lado da caixa
B000088T2Q|4m-kit-escavacao-estegossauro|Kit de escavação do estegossauro 4M|Dinossauro,Ciência|Brinca de paleontólogo;Vira enfeite|Faz pó|Caixa do kit de escavação de dinossauro estegossauro da 4M
B0DFXGRM4L|walkie-talkie-infantil-par|Walkie-talkie infantil em dupla|Aventura,Em dupla|Ótimo para irmãos e amigos;Fácil de usar|Visual mais infantil|Par de walkie-talkies infantis azul e rosa com orelhinhas
B0DRW5TL43|lego-speed-champions-porsche-911-gt3-rs|LEGO Speed Champions Porsche 911 GT3 RS|Montar,Carros|Desafio certo para a idade;Vem com piloto|É mais de exibir que de bater|LEGO Speed Champions Porsche 911 GT3 RS amarelo, presente para menino de 9 anos que ama carros
B076H4QDNN|globo-terrestre-studio-politico|Globo terrestre Studio Político|Geografia,Quarto|Ajuda na escola;Dura muitos anos|Ocupa espaço na mesa|Globo terrestre político azul com base preta
B0DV6T6XHR|patins-infantil-roller-com-protecao|Patins infantil ajustável com proteção|Movimento,Ar livre|Já vem com proteção;Tamanho ajustável|Precisa saber o número do pé|Patins infantil azul de quatro rodas com capacete e proteções
B0785S55QQ|wacom-one-mesa-digitalizadora|Mesa digitalizadora One by Wacom|Arte,Tecnologia|Marca conhecida;Acompanha a evolução|Só funciona com computador|Mesa digitalizadora One by Wacom preta com caneta
B07Q1GHB5X|hontry-binoculo-compacto|Binóculo compacto Hontry|Natureza,Passeio|Serve para a família toda;Leve para levar|Pede cuidado ao usar|Binóculo compacto Hontry preto com bolsinha e cordão
B0CGY1Q3YP|lego-technic-mercedes-amg-f1-w14|LEGO Technic Mercedes-AMG F1|Montar,Fórmula 1|Anda de verdade;Montagem diferente|Pede paciência|LEGO Technic Mercedes-AMG F1 preto e verde ao lado da caixa
B000H5V08E|4m-kit-sistema-solar-planetario|Kit sistema solar 4M para montar e pintar|Ciência,Arte|Junta arte e ciência;Enfeita o quarto|Reserve uma tarde|Caixa do kit sistema solar 4M para montar e pintar os planetas
B06Y44T6FX|box-diario-de-um-banana-10-volumes|Box Diário de um Banana com 10 volumes|Leitura,Coleção|Leitura leve;Rende muitos meses|Confira se ele já tem algum|Box Diário de um Banana com dez livros, presente para menino de 9 anos que gosta de ler
B0BX8W9SPW|fujifilm-instax-mini-12-azul|Câmera instantânea Instax Mini 12|Foto,Especial|Foto sai na hora;Linda para presentear|Filme comprado à parte|Câmera instantânea Fujifilm Instax Mini 12 azul-clara`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa as categorias se alternam
const G = [
  'B0B78424R4 B0CLMCHCJS 6555114746 B07YZQ66S6 8574067547 B08DPYNFW9 8543108667 B077PLGRBY 6555648309',
  'B07G87482Q B0BLJ4FDT4 B076X7CZS2 B0D4J7WYF3 B07D64K7BH B0CGY3FHDR B0FKG8FTYY B0H5BWL5QM B0DLJD5K46 B0CGY9Q4ZW B000088T2Q',
  'B0DFXGRM4L B0DRW5TL43 B076H4QDNN B0DV6T6XHR B0785S55QQ B07Q1GHB5X B0CGY1Q3YP B000H5V08E B06Y44T6FX B0BX8W9SPW',
].map(g => g.split(' '));
const dec = s => +String(s).split('.').join('').replace(/[^0-9,]/g, '').replace(',', '.');
const preco = a => dec(F[a].preco);
const T = G.flat().map(a => { if (!D[a] || !TX[a] || !F[a]) throw new Error('falta ' + a); return D[a]; });
if (T.length !== 30 || Object.keys(D).length !== 30) throw new Error('contagem');
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 80, p <= 80 || p > 160, p <= 160][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + (D[a] || (() => { throw new Error(a); })())[2]).join('\n');
const texto = `# Presente para menino de 9 anos: 30 ideias para acertar

Nove anos é uma idade curiosa. Ele já não quer brinquedo "de criancinha", mas também não virou adolescente. Um dia passa a tarde montando uma nave, no outro quer saber por que os dinossauros sumiram. Aí chega o aniversário e vem a pergunta: qual presente para menino de 9 anos vai agradar de verdade?

A boa notícia é que essa fase abre um mundo de possibilidades. Ele já lê sozinho, entende regras de jogo, aguenta um desafio mais longo e começa a mostrar do que gosta. O presente certo costuma ser aquele que conversa com esse gosto, seja futebol, desenho, espaço ou histórias engraçadas.

Pensando nisso, reunimos 30 ideias de presente para menino de 9 anos, separadas por faixa de preço. Tem blocos de montar, ciência, esporte, jogos de tabuleiro, livros, arte, música e tecnologia. Há opção para o amigo da escola, para o filho, para o sobrinho e para o neto.

Também pensamos em quem vai brincar junto. Um jogo pede companhia, um experimento pede ajuda, um livro pode virar leitura antes de dormir. Muitas vezes, o que a criança mais quer nessa idade é que alguém pare para ver o que ela sabe fazer.

Se você não conhece bem os gostos dele, faça uma pergunta simples aos pais: o que ele anda fazendo quando ninguém manda fazer nada? A resposta quase sempre aponta para o presente. E, se o tempo estiver curto, pule para a parte dos perfis, mais abaixo.

## Como escolhemos cada presente para menino de 9 anos

Olhamos primeiro para a idade. Deixamos de fora brinquedos de criança pequena e jogos pensados para adolescentes. Quando o anúncio trazia a idade indicada, conferimos se ela servia para 9 anos. Em alguns itens, como a bola, o globo e a câmera, essa indicação não aparece, e aí vale o seu bom senso.

Depois, buscamos variedade. Menino não gosta só de bola e carrinho, então você vai encontrar também livro, música, desenho e experiência de ciências. Demos preferência a produtos bem avaliados por quem comprou e a presentes que rendem mais de uma tarde.

Avisamos quando é preciso um adulto por perto, quando falta comprar algo à parte e quando vale confirmar um tamanho. Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente para menino de 9 anos até R$ 80

São ótimas ideias para festa de amigo da escola, lembrança de tios e primos ou para juntar duas coisas na mesma sacola. Um jogo com um livro, por exemplo, vira um presente completo.

${G[0].map(bloco).join('\n')}
## Presente de aniversário para menino de 9 anos, de R$ 80 a R$ 160

Aqui estão os presentes com mais cara de aniversário: kits de ciência, blocos de montar, esporte e o primeiro instrumento. Costuma ser a faixa preferida de tios, padrinhos e avós.

${G[1].map(bloco).join('\n')}
## Presente especial para menino, acima de R$ 160

Para pais, avós e padrinhos que querem marcar a data, ou para dividir entre a família. São presentes que ele deve usar por bastante tempo.

${G[2].map(bloco).join('\n')}
## Qual Presente Combina com Cada Menino?

A idade ajuda, mas o jeito dele ajuda mais. Veja qual destes perfis parece com o menino que você vai presentear.

### Para o que adora montar

Ele espalha as peças no chão e esquece da hora:

${lista(['B0BLJ4FDT4', 'B0CGY9Q4ZW', 'B0CGY3FHDR', 'B0DRW5TL43', 'B0CGY1Q3YP'])}

### Para o curioso que pergunta tudo

Ideias de presente educativo para menino, sem cara de lição:

${lista(['B0D4J7WYF3', 'B0H5BWL5QM', 'B000088T2Q', 'B000H5V08E', 'B076H4QDNN', '8543108667', '6555648309'])}

### Para o que não para quieto

Movimento, quintal, parque e aventura:

${lista(['B0DLJD5K46', 'B076X7CZS2', 'B0DV6T6XHR', 'B07Q1GHB5X', 'B0DFXGRM4L'])}

### Para o criativo

Desenho, música, foto e um pouco de espetáculo:

${lista(['B0B78424R4', 'B0785S55QQ', 'B07G87482Q', 'B0BX8W9SPW', 'B07D64K7BH'])}

### Para jogar com a família

Presentes que colocam todo mundo em volta da mesa:

${lista(['B0CLMCHCJS', 'B07YZQ66S6', 'B08DPYNFW9', 'B077PLGRBY'])}

### Para quem gosta de ler, ou está começando a gostar

Histórias que prendem do começo ao fim:

${lista(['8574067547', 'B06Y44T6FX', '6555114746'])}

## Vale a Pena Dar um Presente sem Tela?

Vale muito. Aos 9 anos, muitos meninos já pedem jogo e celular, e não há problema em gostar disso. Mas um presente longe da tela costuma criar outra coisa: tempo junto.

Um jogo de tabuleiro chama a família. Um kit de ciências pede ajuda de um adulto. Uma bola leva todo mundo para a rua. São momentos que ele lembra depois, mesmo quando o brinquedo já ficou no armário.

Se ele é muito ligado em tecnologia, procure um meio-termo. A mesa digitalizadora e a câmera instantânea usam esse interesse para criar, e não só para assistir.

## Como Deixar o Presente Ainda Mais Divertido

Nessa idade, abrir o presente é metade da festa. Que tal esconder o pacote e deixar três pistas pela casa? Ele vira detetive antes mesmo de rasgar o papel.

Outra ideia é entregar um "vale": uma partida, uma tarde de montagem ou um passeio para estrear a bola. Escreva à mão e coloque dentro do embrulho.

E, se tiver irmão menor em casa, avise os pais sobre as peças pequenas. É um cuidado simples que evita susto.

## Perguntas Frequentes

### O que dar de presente para menino de 9 anos?

Blocos de montar, jogos de tabuleiro, kits de ciência, livros engraçados e itens de esporte costumam agradar. Para acertar, comece pelo que ele já faz por vontade própria.

### Qual o melhor presente de aniversário para menino de 9 anos?

O melhor é o que combina com ele. Para quem gosta de construir, um LEGO. Para quem adora histórias, o box Diário de um Banana. Para quem vive na rua, bola ou patins.

### Qual presente barato dar para um menino de 9 anos?

O kit de desenho One Piece, o jogo Bloqueio, o livro do Capitão Cueca e o jogo The Mind estão entre os mais em conta desta lista.

### Qual presente educativo é bom para menino de 9 anos?

Microscópio infantil, globo terrestre, kit de escavação e livros de ciências despertam a curiosidade sem cara de lição. O xadrez também é uma ótima pedida.

### O que dar para um menino de 9 anos que já tem tudo?

Prefira algo para fazer, e não só para ter: um instrumento, um kit de mágicas ou uma câmera instantânea. Um passeio combinado junto com o presente também funciona.

### Menino de 9 anos ainda gosta de brinquedo?

Gosta, só que o brinquedo muda. Ele costuma preferir desafios, coleções, jogos com regras e coisas que possa mostrar aos amigos.

### Quanto gastar em um presente para menino de 9 anos?

Neste guia há ideias a partir de pouco menos de R$ 40 até cerca de R$ 440. Para amigo da escola, a primeira faixa resolve muito bem.

## Um Presente para Menino de 9 Anos que Vira Lembrança

Daqui a alguns anos, ele talvez não lembre do embrulho. Mas vai lembrar da primeira partida que ganhou de você, do dinossauro que escavou na mesa da cozinha ou da música que tocou para a avó.

Escolha pensando nele, coloque um bilhete e, se puder, fique para brincar.

Se há crianças de outras idades na família, veja também o melhor presente para menino de 3 anos. Para os pequenos leitores e os grandes também, temos ideias de presente para quem gosta de ler, e para os apaixonados por cesta, os presentes para quem gosta de basquete. Se o orçamento está apertado, o guia de presente barato ajuda bastante.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], amazon = { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: dec(F[a].nota), avaliacoes: +F[a].avaliacoes };
  const lojas = { amazon }; if (ML[a]) lojas.ml = ML[a]; if (SH[a]) lojas.shopee = SH[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]], lojas };
});
// capa indicada pela A.G. (Magnific), recortada em 3:2 com extras/capa.js
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: process.env.ALT_CAPA || 'Menino sorrindo com dois presentes nas mãos, ideias de presente para menino de 9 anos', largura: 1400, altura: 933, credito: 'gpointstudio / Magnific' };
const tres = Object.keys(ML).length && Object.keys(SH).length;
const post = {
  slug: SLUG, status: 'agendado', data: '2027-01-05', publicar: '2027-01-05T07:00:00-03:00',
  titulo: 'Presente para menino de 9 anos: 30 ideias para acertar',
  titleTagCompleto: 'Presente para menino de 9 anos: 30 ideias que ele vai amar',
  desc: 'Presente para menino de 9 anos: LEGO, jogos, ciência, esporte, livros e música para o aniversário, com ideias por faixa de preço e pelo jeito dele.',
  palavraChave: 'presente para menino de 9 anos',
  categorias: ['idade'], cat: 'Idade', trilha: 'idade', trilhaAtual: 'Menino de 9 anos', cor: 'pessego', pre: 'm9-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de blocos de montar a livros e música'], ['3 faixas de preço', 'até R$ 80, de R$ 80 a R$ 160 e acima de R$ 160'], tres ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 24/12/2026']],
  pouco: [[idx('B0DRW5TL43') - 1, 'Melhor no geral', 'Um LEGO com o desafio certo para a idade.'], [idx('B0CLMCHCJS') - 1, 'Melhor custo', 'Jogo de estratégia fácil de aprender.'], [idx('B07D64K7BH') - 1, 'Mais criativo', 'Truques para treinar e apresentar à família.']],
  posNemTodo: null,
  marcas: ['aquele que conversa com esse gosto', 'se puder, fique para brincar'],
  links: [['melhor presente para menino de 3 anos', 'melhor-presente-menino-3-anos.html'], ['presente para quem gosta de ler', 'presente-para-quem-gosta-de-ler.html'], ['presentes para quem gosta de basquete', 'presentes-para-quem-gosta-de-basquete.html'], ['presente barato', 'presente-barato.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'menino-9-anos'); fs.mkdirSync(orig, { recursive: true });
// ajustes de recorte conferidos em 24/12; bola, box Diário de um Banana, walkie-talkie e Instax foram recortados à mão pelo contorno: não refazer com o recorte automático
const OPC = { B0CGY9Q4ZW: { limite: 180 }, B07Q1GHB5X: { limite: 205 }, B076X7CZS2: { limite: 215 }, B0BX8W9SPW: { limite: 170 } };
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'menino-9-anos-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: t[7] || 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...OPC[t[0]] }))));
(async () => {
  for (const t of T) { const d = path.join(orig, t[1] + '.jpg'); if (!fs.existsSync(d)) { const u = F[t[0]].img.replace(/\._[^/]*$/, '._AC_SL1000_.jpg'); const r = await fetch(u); if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); } }
  console.log('fotos ok', produtos.length, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'h1', post.titulo.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split('presente para menino de 9 anos').length - 1, 'ml', Object.keys(ML).length, 'shopee', Object.keys(SH).length);
})();
