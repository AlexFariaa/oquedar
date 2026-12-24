// Monta conteudo/posts/presente-para-quem-vai-viajar/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 24/12/2026 (Playwright): pesquisa-viajar-candidatos.json. Depois: aplicar-loja.js para ML e Shopee.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-quem-vai-viajar', HOJE = '2026-12-24', KW = 'presente para quem vai viajar', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-viajar-candidatos.json').itens.map(x => [x.asin, x])), TX = require('./textos-viajar.js');
// lojas.ml e lojas.shopee por ASIN, quando a pesquisa existir
const le = l => fs.existsSync(path.join(__dirname, `pesquisa-viajar-${l}.js`)) ? require(`./pesquisa-viajar-${l}.js`) : null, ML = le('ml'), SH = le('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B0HFV4F1DF|kit-frascos-de-viagem-silicone|Kit de frascos de viagem em silicone|Mala,Lembrancinha|Evita vazamento na mala;Reutilizável|Pequeno para viagens muito longas|Kit com quatro frascos de viagem em silicone dentro de estojo transparente
B08SW8JWV3|nabaiji-toalha-de-microfibra|Toalha de microfibra Nabaiji|Praia,Prática|Seca rápido;Ocupa pouco espaço|Visual simples, melhor em um kit|Toalha de microfibra Nabaiji azul dobrada com faixa vermelha
8566642465|caderno-de-viagens-da-pilar|Caderno de viagens da Pilar|Criança,Diário|Distrai sem tela;Vira lembrança|Só para crianças|Capa do Caderno de viagens da Pilar, com a menina segurando um lápis
B09KBZ6MGJ|luvas-femininas-touch|Luvas femininas para usar no celular|Frio,Mimo|Quentinhas;Dá para mexer no celular|Modelo só feminino|Luvas femininas pretas com punho felpudo para viagem no frio
B07MVJL42N|diario-de-viagem-em-couro|Diário de viagem em couro|Diário,Lembrança|Bonito;Bom para escrever e desenhar|Páginas sem linhas|Diário de viagem em couro marrom fechado com cordão, presente para quem vai viajar
B0FPTL27ZG|almofada-de-pescoco-para-viagem|Almofada de pescoço para viagem|Avião,Ônibus|Apoia bem a cabeça;Capa sai para lavar|Ocupa espaço fora da mala|Almofadas de pescoço para viagem em cinza, azul e rosa
B09ZP45DHS|chapeu-feminino-dobravel|Chapéu feminino dobrável|Praia,Verão|Dobra na mala;Abertura para o rabo de cavalo|Estilo mais esportivo|Mulher de costas com chapéu dobrável claro e rabo de cavalo
B0D67TV9LB|kit-organizador-de-mala|Kit organizador de mala|Mala,Organização|Deixa tudo separado;Bonito|Tom claro pede cuidado|Kit organizador de mala bege com várias bolsas e nécessaires, presente para quem vai viajar
B0F9B6L31Y|kit-segunda-pele-termica|Kit segunda pele térmica|Frio,Roupa|Kit completo para o frio;Vai por baixo da roupa|Precisa saber o tamanho|Casal com roupa térmica segunda pele, touca, luvas e meias
B0CN1CLQVJ|mascara-de-dormir-3d|Máscara de dormir 3D|Avião,Descanso|Dá para piscar à vontade;Macia|Confira a cor antes de comprar|Máscara de dormir 3D rosa vista pela frente e por dentro
B0BJTS3NWW|calvin-olivia-cachecol-xadrez|Cachecol xadrez Calvin & Olivia|Frio,Unissex|Macio;Combina com tudo|Só para destinos frios|Cachecol xadrez Calvin & Olivia vermelho e preto com franjas
B0BM3W3YNG|brasile-carteira-porta-passaporte|Carteira porta-passaporte Brasile|Documentos,Couro|Guarda dois passaportes;Elegante|Faz mais sentido em viagem internacional|Carteira porta-passaporte Brasile de couro aberta com passaporte e cartões
B0DCP88ZLQ|gshield-adaptador-universal-de-tomada|Adaptador universal de tomada Gshield|Tecnologia,Exterior|Serve em muitos países;Tem entrada USB|Não muda a voltagem|Adaptador universal de tomada Gshield preto com entradas USB
B0DH2B5RD9|romantic-crown-mochila-de-viagem|Mochila de viagem Romantic Crown|Mochila,Fim de semana|Aumenta de tamanho;Tem lugar para sapato|Cheia, pode passar do limite de bordo|Mochila de viagem Romantic Crown clara com vista dos compartimentos
B08T217VRQ|unlocked-mapa-mundi-de-raspar|Mapa-múndi de raspar Unlocked|Decoração,Lembrança|Divertido;Bonito na parede|Vem sem moldura|Mapa-múndi de raspar Unlocked com fundo preto e países coloridos
B07DQBC6NH|ugreen-estojo-organizador-de-cabos|Estojo organizador de cabos UGREEN|Tecnologia,Organização|Acaba com o nó de cabos;Protege bem|Não cabe notebook|Estojo rígido UGREEN cinza para organizar cabos e carregadores em viagem
B0CCBRKYQV|necessaire-masculina-de-couro|Nécessaire masculina de couro|Mala,Couro|Elegante;Fácil de carregar|Couro pede cuidado com água|Nécessaire masculina de couro preto com alça lateral
B07M9MJMKY|chapeu-de-palha-masculino|Chapéu de palha masculino|Praia,Estilo|Clássico;Faz boa sombra|Pede cuidado na mala|Chapéu de palha masculino com faixa preta
B0CH85M6S2|bagsmart-necessaire-de-pendurar|Nécessaire de pendurar BAGSMART|Mala,Beleza|Fica pendurada no banheiro;Bem dividida|Cheia fica volumosa|Nécessaire de pendurar BAGSMART preta aberta com gancho e divisórias
B095S4K3JH|album-de-fotos-para-instax-mini|Álbum de fotos para Instax Mini|Lembrança,Fotos|Cabe muita foto;Bom de folhear|Só para fotos pequenas|Álbum de fotos preto para Instax Mini fechado e aberto
B0C4X5D2RD|insmeer-mochila-termica|Mochila térmica INSMEER|Praia,Estrada|Mãos livres;Serve também no camping|Pesada quando cheia|Mochila térmica INSMEER preta com detalhes em verde-água
B0C6B6T7VC|pavilia-manta-e-travesseiro-de-viagem|Manta e travesseiro de viagem PAVILIA|Avião,Conforto|Manta que vira travesseiro;Muito macia|Quente demais para o verão|Manta e travesseiro de viagem PAVILIA rosa com bolsinha
B0D5M9XYQ3|conjunto-gorro-cachecol-e-luvas|Conjunto de gorro, cachecol e luvas|Frio,Kit|Tudo combinando;Já vem resolvido|Só para destinos frios|Conjunto de gorro, cachecol e luvas em malha cinza-escuro
B0DDT1FDDZ|homespon-bolsa-de-praia-grande|Bolsa de praia grande HOMESPON|Praia,Família|Cabe tudo;Fecha com zíper|Poucas unidades à venda|Bolsa de praia grande HOMESPON azul-marinho com bolsos de tela
B0GJTWBNY7|apple-airtag|Apple AirTag|Tecnologia,Segurança|Mostra onde está a mala;Muito pequeno|Só funciona com iPhone|Rastreador Apple AirTag prateado para colocar na mala
B0CZ9M6X8Q|anker-carregador-portatil|Carregador portátil Anker|Tecnologia,Dia a dia|Cabo já embutido;Vai na bagagem de mão|Não pode ser despachado|Carregador portátil Anker preto com cabo embutido, presente para quem vai viajar
B0CX5B4N1N|jbl-go-4-caixa-de-som|Caixa de som JBL Go 4|Música,Praia|Resiste a água e areia;Cabe na mão|Som para grupos pequenos|Caixa de som JBL Go 4 azul com alça
B0BX8XKNYK|instax-mini-12-camera-instantanea|Câmera Instax Mini 12|Fotos,Lembrança|Foto na hora;Fácil de usar|Filme vendido à parte|Câmera instantânea Instax Mini 12 branca com foto saindo
B08HMWZBXC|soundcore-q30-fone-sem-fio|Fone soundcore Q30|Avião,Música|Diminui o barulho;Bom para trajetos longos|Ocupa mais espaço que um fone pequeno|Fone de ouvido sem fio soundcore Q30 preto
B0G4SL3W21|amazon-kindle|Kindle|Leitura,Presente especial|Muitos livros em um aparelho;Bom para ler no sol|O mais caro da lista|Mãos segurando um Kindle com a página de um livro na tela`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  'B07MVJL42N B0D67TV9LB B0FPTL27ZG B09ZP45DHS B0BM3W3YNG B0CN1CLQVJ B0HFV4F1DF B0BJTS3NWW 8566642465 B08SW8JWV3 B0F9B6L31Y B09KBZ6MGJ',
  'B0DH2B5RD9 B08T217VRQ B0CH85M6S2 B0DCP88ZLQ B07M9MJMKY B0C6B6T7VC B0CCBRKYQV B0C4X5D2RD B07DQBC6NH B0D5M9XYQ3 B095S4K3JH',
  'B0GJTWBNY7 B0BX8XKNYK B0DDT1FDDZ B08HMWZBXC B0CZ9M6X8Q B0CX5B4N1N B0G4SL3W21',
].map(g => g.split(' '));
const preco = a => +F[a].preco.replace(/[^0-9,]/g, '').replace(',', '.');
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a]) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 100, p <= 100 || p > 200, p <= 200][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Presente para quem vai viajar: 30 ideias úteis e bonitas

A passagem está comprada, a contagem regressiva começou e a pessoa só fala disso. Escolher um presente para quem vai viajar é gostoso porque você entra um pouquinho na história: ela vai usar o que ganhou longe de casa e lembrar de você no caminho.

Só que nem tudo funciona. Presente grande atrapalha a mala, presente frágil dá preocupação, e aquele enfeite lindo vai ficar esperando na estante até a volta.

Um bom presente de viagem costuma caber em uma destas três ideias: deixa a viagem mais confortável, resolve um problema antes de ele acontecer ou ajuda a guardar as lembranças. Pode ser uma almofada para o ônibus, um organizador para a mala, um diário de capa bonita ou uma câmera que entrega a foto na hora.

Reunimos 30 ideias para homem, mulher e criança, a partir de cerca de R$ 30. Tem para quem vai tirar férias na praia, para quem vai conhecer o frio, para a primeira viagem internacional e para o bate e volta de fim de semana.

Antes de escolher, tente descobrir duas coisas: para onde a pessoa vai e como ela vai chegar lá. Quem passa a noite no ônibus precisa de uma coisa, quem vai de carro com a família precisa de outra. Com essas respostas, metade da lista já se resolve.

Se não der para perguntar sem estragar a surpresa, vá no que serve em qualquer destino: organizador de mala, diário, máscara de dormir ou carregador portátil. Não dependem de clima nem de tamanho.

As sugestões estão separadas por faixa de preço. Se estiver com pressa, pule para a parte dos tipos de viajante, mais abaixo, e escolha pelo jeito da viagem.

## Como escolhemos estes presentes de viagem

Pensamos em cada momento do passeio: arrumar a mala, enfrentar o trajeto, aproveitar o destino e contar tudo na volta. Só entrou o que ajuda em alguma dessas horas e ainda tem cara de presente.

Também demos preferência a produtos bem avaliados por quem comprou e misturamos estilos, para não virar uma lista só de mala e nécessaire. Quando um item depende do tamanho, do tipo de celular ou de uma regra do avião, avisamos no texto, para ninguém descobrir isso no aeroporto.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente para quem vai viajar até R$ 100

Aqui estão as lembrancinhas e os presentes em conta. São ótimos para amigo, colega de trabalho ou aquele parente que vai embarcar na semana que vem. Dois ou três juntos já formam um kit de viagem bem caprichado.

${G[0].map(bloco).join('\n')}
## Presentes de viagem de R$ 100 a R$ 200

Nesta faixa entram os itens que a pessoa vai usar em muitas viagens, e não só na próxima.

${G[1].map(bloco).join('\n')}
## Presente especial para quem vai viajar, acima de R$ 200

Para uma lua de mel, um intercâmbio, uma formatura ou a viagem dos sonhos que finalmente saiu do papel. Também são boas opções para dividir entre família e amigos.

${G[2].map(bloco).join('\n')}
## Qual Presente Combina com Cada Tipo de Viajante?

Ainda em dúvida? Pense no jeito da viagem.

### Quem vai para a praia

Sol, areia e nenhuma pressa. Para essa pessoa, leve o verão embrulhado:

${lista(['B0DDT1FDDZ', 'B07M9MJMKY', 'B09ZP45DHS', 'B0C4X5D2RD', 'B08SW8JWV3', 'B0CX5B4N1N'])}

### Quem vai conhecer o frio

Quem mora no calor quase nunca tem essas peças no armário:

${lista(['B0D5M9XYQ3', 'B0BJTS3NWW', 'B0F9B6L31Y', 'B09KBZ6MGJ'])}

### Quem vai passar horas no avião ou no ônibus

O melhor presente aqui é chegar descansado:

${lista(['B0FPTL27ZG', 'B0C6B6T7VC', 'B0CN1CLQVJ', 'B08HMWZBXC', 'B0G4SL3W21'])}

### Quem vai viajar para fora do Brasil pela primeira vez

Frio na barriga e muita coisa para lembrar. Estes ajudam:

${lista(['B0BM3W3YNG', 'B0DCP88ZLQ', 'B0GJTWBNY7', 'B0CZ9M6X8Q', 'B07DQBC6NH'])}

### Quem gosta de guardar lembranças

Para a viagem continuar depois da volta:

${lista(['B07MVJL42N', 'B0BX8XKNYK', 'B095S4K3JH', 'B08T217VRQ', '8566642465'])}

## Vale a Pena Dar um Presente Antes da Viagem?

Vale, e é quando ele faz mais sentido. Se a pessoa ganha uns dias antes, consegue testar, colocar na mala e usar desde o primeiro trajeto.

O cuidado é com o espaço. Quem vai de avião só com bagagem de mão não tem onde colocar uma caixa grande. Nesse caso, prefira algo pequeno, como a carteira porta-passaporte, o AirTag ou a máscara de dormir. Se o presente for maior, entregue com tempo ou deixe para a volta, como o mapa de raspar e o álbum.

## Como Embrulhar um Presente para um Viajante

Um mapa impresso ou uma folha de revista de turismo no lugar do papel de presente já dá o clima. Prenda com barbante e faça uma etiqueta parecida com a de mala, com o nome da pessoa e o destino.

Outra ideia é usar o próprio presente como embalagem: a nécessaire, a mochila ou a bolsa de praia guardam os mimos menores. Coloque um bilhete para abrir só quando chegar lá. Custa nada e é o que mais emociona.

## Perguntas Frequentes

### O que dar de presente para quem vai viajar?

Almofada de pescoço, kit organizador de mala, diário de viagem, porta-passaporte, carregador portátil e nécessaire agradam a maioria. O ideal é escolher de acordo com o destino e o meio de transporte.

### Qual presente dar para uma amiga que vai viajar?

A nécessaire de pendurar, o diário em couro, a máscara de dormir e o kit organizador de mala são escolhas bonitas e úteis. Se o destino for praia, vá de chapéu ou bolsa.

### O que dar para um homem que vai viajar?

Nécessaire de couro, estojo para cabos, chapéu de palha, mochila e adaptador de tomada funcionam bem, tanto para passeio quanto para viagem a trabalho.

### O que dar para quem vai viajar para o exterior?

Carteira porta-passaporte, adaptador universal de tomada e rastreador para a mala. São três coisas que fazem falta logo no primeiro dia.

### Qual lembrancinha barata dar para quem vai viajar?

O kit de frascos, a toalha de microfibra, as luvas e o diário em couro custam menos de R$ 60 e podem virar um kit.

### Pode levar carregador portátil no avião?

Pode, sempre na bagagem de mão e nunca na mala despachada. Hoje o limite é de dois por pessoa, e os maiores precisam de autorização da companhia. Como as regras mudam, vale conferir com a empresa aérea antes de embarcar.

### O que dar para uma criança que vai viajar nas férias?

O Caderno de viagens da Pilar com uma caixa de lápis de cor é uma graça. Para as maiores, a câmera instantânea vira a diversão do passeio.

## Um Presente que Viaja Junto

O melhor presente de viagem não precisa ser caro. Ele aparece na hora certa: no frio do avião, na mala em ordem, na foto que saiu no meio do passeio. Escolha com carinho e peça uma história de volta.

Se quiser mais inspiração, veja as ideias de presente para quem gosta de ler, para as férias com um livro na bolsa, e os presentes tecnológicos para homens. Temos também uma lista de presente para mulheres e, para gastar pouco, a de presente barato.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], f = F[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
    lojas: { amazon: { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: +f.nota.replace(',', '.'), avaliacoes: +f.avaliacoes }, ...(ML && ML[a] ? { ml: ML[a] } : {}), ...(SH && SH[a] ? { shopee: SH[a] } : {}) } };
});
// capa indicada pela A.G. (Magnific 412501485), recortada em 3:2 com extras/capa.js
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mulher sorrindo com mala e mochila no aeroporto, ideias de presente para quem vai viajar', largura: 1400, altura: 933, credito: 'Magnific' };
const temCapa = fs.existsSync(path.join(raiz, capa.src));
const post = {
  slug: SLUG, status: temCapa && ML && SH ? 'agendado' : 'rascunho', data: '2027-01-08', publicar: '2027-01-08T07:00:00-03:00',
  titulo: 'Presente para quem vai viajar: 30 ideias úteis e bonitas',
  titleTagCompleto: 'Presente para quem vai viajar: 30 ideias úteis e bonitas',
  desc: 'Procurando presente para quem vai viajar? Veja sugestões a partir de cerca de R$ 30 para a mala, o avião, a praia e o frio, para homem e mulher.',
  palavraChave: KW,
  categorias: ['interesse'], cat: 'Interesse', trilha: 'interesse', trilhaAtual: 'Viagem', cor: 'lavanda', pre: 'viajar-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente para quem vai viajar, para homem, mulher e criança'], ['3 faixas de preço', 'até R$ 100, de R$ 100 a R$ 200 e acima de R$ 200'], ML && SH ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 24/12/2026']],
  pouco: [[idx('B0D67TV9LB') - 1, 'Melhor no geral', 'Deixa a mala em ordem em qualquer destino.'], [idx('B0HFV4F1DF') - 1, 'Melhor custo', 'Ajuda a evitar xampu derramado por cerca de R$ 30.'], [idx('B0BX8XKNYK') - 1, 'Para guardar', 'A foto sai na hora, no meio do passeio.']],
  posNemTodo: null,
  marcas: ['você entra um pouquinho na história', 'um bilhete para abrir só quando chegar lá'],
  links: [['presente para quem gosta de ler', 'presente-para-quem-gosta-de-ler.html'], ['presentes tecnológicos para homens', 'presentes-tecnologicos-para-homens.html'], ['presente para mulheres', 'presente-para-mulheres.html'], ['presente barato', 'presente-barato.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'viajar'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
// fotos de cenário ficam inteiras
const FOTO = ['B07MVJL42N', '8566642465', 'B0G4SL3W21'];
// produtos brancos ou claros: sem apagar 'furos' e com o branco só vazando por vãos largos
const BRANCOS = ['B0HFV4F1DF', 'B0D67TV9LB', 'B09ZP45DHS', 'B0DH2B5RD9', 'B0GJTWBNY7', 'B0BX8XKNYK'];
// sombra clara no chão: limite mais baixo some com ela sem comer o produto escuro
const SOMBRA = { B09KBZ6MGJ: 95, B0C4X5D2RD: 150, B0CCBRKYQV: 175, B07DQBC6NH: 170, B0CH85M6S2: 215, B0DH2B5RD9: 243, B0DDT1FDDZ: 205, B07M9MJMKY: 215 };
fs.writeFileSync(path.join(__dirname, 'viajar-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: FOTO.includes(t[0]) ? 'foto' : ['B0D67TV9LB', 'B09ZP45DHS'].includes(t[0]) ? 'recorte' : 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...(BRANCOS.includes(t[0]) ? { furos: false, erode: 5, limite: 250 } : {}), ...(SOMBRA[t[0]] ? { limite: SOMBRA[t[0]] } : {}) }))));
(async () => {
  for (const t of T) {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) continue;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
