// Monta conteudo/posts/presente-para-menina-de-15-anos/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 29/12/2026 (Playwright): pesquisa-menina-15-anos-candidatos.json (30 aprovados pela A.G.; as 4 reservas ficam fora).
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-menina-de-15-anos', HOJE = '2026-12-29', KW = 'presente para menina de 15 anos', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-menina-15-anos-candidatos.json').slice(0, 30).map(x => [x.asin, x])), TX = require('./textos-menina-15-anos.js');
// lojas.ml e lojas.shopee por ASIN, quando a pesquisa existir
const le = l => fs.existsSync(path.join(__dirname, `pesquisa-menina-15-anos-${l}.js`)) ? require(`./pesquisa-menina-15-anos-${l}.js`) : null, ML = le('ml'), SH = le('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B0GL4H337K|conjunto-colar-e-brincos-ponto-de-luz|Conjunto colar e brincos ponto de luz|Joias,Debutante|Delicado para usar sempre;Vem em caixa de presente|É semijoia e pede cuidado com perfume|Colar e brincos ponto de luz na caixa, presente para menina de 15 anos
858057837X|diario-uma-pergunta-por-dia|Diário Uma pergunta por dia|Escrita,Lembrança|Rápido de preencher;Ganha valor com o tempo|Pede constância|Capa do diário Uma pergunta por dia, para responder ao longo de cinco anos
B0DS6HSXMD|luminaria-de-mesa-aesthetic|Luminária de mesa com base de madeira|Quarto,Lembrancinha|Luz aconchegante;Combina com qualquer quarto|Precisa de tomada ou porta USB|Luminária de mesa aesthetic com cúpula plissada e base de madeira
B0091GATMI|aquarela-pentel-24-cores|Aquarela Pentel com 24 cores|Arte,Criativa|Muitas cores para misturar;Marca conhecida|Pincel melhor e papel são à parte|Estojo de aquarela Pentel com tubos de tinta coloridos
6555326077|livro-amanhecer-na-colheita|Livro Amanhecer na colheita|Livros,Fãs|Edição de colecionador;Capa dura|Melhor para quem já conhece a série|Capa do livro Amanhecer na colheita, edição de colecionador, de Suzanne Collins
B0FC7N2GB3|kit-3-pulseiras-delicadas|Kit com 3 pulseiras delicadas|Joias,Amigas|Barato e bonito;Dá para dividir entre amigas|É folheado e pede cuidado com água|Kit com três pulseiras delicadas prateadas
B09FL6YR9L|projetor-de-galaxia-astronauta|Projetor de galáxia para o quarto|Quarto,Noite de filme|Muda o clima do quarto;Tem controle remoto|Funciona ligado à energia|Projetor de galáxia em formato de astronauta com controle remoto
B0BPTRGJXG|kit-giovanna-baby-body-splash|Kit Giovanna Baby body splash e sabonetes|Perfume,Lembrancinha|Perfume leve;Já vem com cara de presente|Conferir se há alergia a perfume|Kit Giovanna Baby com body splash e sabonetes em caixa rosa
B0F2W2VT9V|diario-com-cadeado-lumai|Diário com cadeado Lumai|Escrita,Segredos|Fecho com senha;Folhas podem ser repostas|A senha precisa ser lembrada|Diário Lumai rosa com cadeado de senha
B0D12L74P8|porta-joias-songmics-rosa|Porta-joias Songmics|Quarto,Acessórios|Organiza as peças;Vai na viagem|Compacto para quem tem muitas peças|Porta-joias Songmics rosa aberto com divisórias
B000GAYQJ0|relogio-casio-vintage-a158wa|Relógio Casio Vintage|Retrô,Unissex|Vai com tudo;Modelo muito querido|Caixa pequena para quem gosta de relógio grande|Relógio Casio Vintage prateado digital
858235763X|box-era-uma-vez-um-coracao-partido|Box Era uma vez um coração partido|Livros,Romance|Trilogia completa;Leitura que prende|Só para quem curte fantasia romântica|Box com a trilogia Era uma vez um coração partido, de Stephanie Garber
B0FPNXM7TF|caixa-de-som-jbl-go-essential|Caixa de som JBL Go Essential 2|Música,Unissex|Vai para todo lado;Aguenta respingo|Volume pensado para uso próximo|Caixa de som JBL Go Essential 2 preta
B0F2TPQGFD|bolsa-tote-mini-gocase|Bolsa tote mini Gocase|Bolsas,Dia a dia|Visual limpo;Alça de mão e transversal|Não cabe caderno grande|Bolsa tote mini Gocase preta com alça transversal
B0FFMS6G6X|kit-skincare-beyoutiful-adolescentes|Kit de cuidados com a pele BeYoutiful|Autocuidado,Festa do pijama|Feito para pele jovem;Embalagem alegre|Vale testar antes em pele sensível|Kit de skincare BeYoutiful para adolescentes em caixa colorida
B0CV2HGKDQ|lego-botanicals-flor-de-ameixeira|LEGO Botanicals flor de ameixeira|Montar,Decoração|Passatempo longe da tela;Vira enfeite|A montagem pede paciência|LEGO Botanicals flor de ameixeira montada em vaso azul
B07R1XJNT9|luzes-led-para-espelho-camarim|Luzes de LED para espelho camarim|Quarto,Maquiagem|Visual de camarim;Brilho ajustável|Vem de fora e demora mais|Luzes de LED instaladas em volta de um espelho, estilo camarim
B0DH2B5RD9|mochila-romantic-crown|Mochila Romantic Crown|Viagem,Escola|Espaçosa e expansível;Serve para escola e viagem|Grande para passeio rápido|Mochila Romantic Crown clara com vários compartimentos
B0HL8Y6Z52|mini-impressora-de-etiquetas|Mini impressora de etiquetas|Papelaria,Organização|Imprime sem tinta;Funciona pelo celular|Imprime sem cor|Mini impressora térmica branca ao lado do celular
B09S6JKB52|kit-skin1004-centella|Kit SKIN1004 Centella de viagem|Autocuidado,Coreano|Miniaturas para experimentar;Rotina simples|Quem faz tratamento deve confirmar antes|Kit de miniaturas SKIN1004 Centella
B0CRTF579W|fone-soundcore-p30i|Fone sem fio Soundcore P30i|Música,Unissex|Abafa o barulho;Estojo apoia o celular|Fones pequenos podem se perder|Fone sem fio Soundcore P30i rosa claro com estojo
B0H6XQWZXR|kit-de-desenho-96-pecas|Kit de desenho com estojo|Arte,Unissex|Material completo;Estojo para carregar|Muitas peças para guardar|Kit de desenho com lápis de cor, grafites e estojo preto
B0F62G4ZW5|copo-stanley-quencher-rosa|Copo Stanley Quencher ProTour|Dia a dia,Tendência|Acompanha na rotina;Canudo que dobra|Não vai solto na mochila|Copo térmico Stanley Quencher rosa com alça e canudo
B095S4K3JH|album-de-fotos-para-instax-mini|Álbum de fotos para Instax Mini|Foto,Memórias|Muito espaço;Guarda as fotos com cuidado|Só serve para fotos pequenas|Álbum preto para fotos Instax Mini
B0BX8V5SDW|camera-instax-mini-12-lilas|Câmera Instax Mini 12 lilás|Foto,Presente especial|Foto na hora;Fácil de usar|O filme é à parte|Câmera instantânea Fujifilm Instax Mini 12 lilás com foto saindo
B07JNHN2WH|relogio-casio-vintage-mesh|Relógio Casio vintage feminino|Joias,Retrô|Delicado;Pulseira de malha|Mostrador pequeno|Relógio Casio digital feminino prateado com pulseira de malha
B076BPW77T|ukulele-shelby-concerto|Ukulele Shelby concerto|Música,Unissex|Fácil de começar;Leve de carregar|Precisa afinar com frequência|Ukulele Shelby de madeira
B07V1FXKTW|bolsa-transversal-kipling-sabian|Bolsa transversal Kipling Sabian|Bolsas,Marca querida|Deixa as mãos livres;Leve|A entrega pode demorar|Bolsa transversal Kipling Sabian preta com chaveiro de macaco
B0GRD9844Q|fone-jbl-tune-lavanda|Fone JBL Tune 530BT lavanda|Música,Estilo|Cor linda;Botões no próprio fone|Ocupa espaço na mochila|Fone de ouvido JBL Tune 530BT lavanda
B0H1BG5J3L|toca-discos-vedo-retro|Toca-discos VEDO retrô|Música,Presente especial|Toca vinil e músicas do celular;Visual lindo|Os discos são à parte|Toca-discos VEDO retrô em madeira com tampa transparente`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  'B0GL4H337K 858057837X B0DS6HSXMD B0091GATMI 6555326077 B0FC7N2GB3 B09FL6YR9L B0BPTRGJXG B0F2W2VT9V B0D12L74P8',
  'B000GAYQJ0 858235763X B0FPNXM7TF B0F2TPQGFD B0FFMS6G6X B0CV2HGKDQ B07R1XJNT9 B0DH2B5RD9 B0HL8Y6Z52 B09S6JKB52 B0CRTF579W B0H6XQWZXR B0F62G4ZW5 B095S4K3JH',
  'B0BX8V5SDW B07JNHN2WH B076BPW77T B07V1FXKTW B0GRD9844Q B0H1BG5J3L',
].map(g => g.split(' '));
const preco = a => +F[a].preco.replace(/[^0-9,]/g, '').replace(',', '.');
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a]) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 100, p <= 100 || p > 200, p <= 200][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Presente para menina de 15 anos: 30 ideias para acertar

Quinze anos é daquelas datas que a família inteira quer marcar. Tem menina que sonha com festa, valsa e vestido. Tem menina que prefere uma viagem, um jantar com as amigas ou um domingo comum com bolo em casa. Nos dois casos, fica a mesma pergunta: qual presente para menina de 15 anos vai fazer os olhos brilharem?

A dificuldade é que essa idade muda rápido. Ela já não quer nada com cara de criança, mas também não é adulta. Tem gosto próprio, repara no que as amigas usam, monta o quarto do seu jeito e percebe quando o presente foi escolhido sem pensar.

Por isso reunimos 30 ideias para pais, tios, padrinhos e amigas. Tem joia e relógio para guardar de lembrança, câmera instantânea, som, coisas para o quarto, bolsas, livros, arte, cuidado suave com a pele e até instrumento musical. Os preços começam perto de R$ 30 e sobem para os presentes que vale a pena dividir entre a família.

Alguns deles servem também para menino de 15 anos, e avisamos no texto quando for o caso.

Antes de escolher, tente descobrir o que ela anda fazendo nas horas livres. Ouve música o dia todo? Desenha? Lê um livro atrás do outro? Vive tirando foto? A resposta quase sempre já aponta o caminho.

Se não der para descobrir, aposte no que acompanha qualquer estilo: uma joia delicada, um diário, uma luminária bonita ou uma mochila boa. E, se estiver com pressa, pule para a parte dos perfis, mais abaixo.

## Como escolhemos cada presente de 15 anos

Olhamos primeiro para a idade. Ficaram de fora brinquedos de criança e tudo o que tenha cara de adulto demais, como bebida e peça sensual. Também evitamos presente que passa recado sobre o corpo ou sobre como uma menina deveria ser.

Depois, buscamos variedade, para a lista não virar só maquiagem e bijuteria. Demos preferência a produtos bem avaliados por quem comprou e a marcas que as adolescentes reconhecem.

Quando algo pede atenção, como alergia, filme à parte ou entrega mais demorada, avisamos no texto. Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## O que dar de presente para menina de 15 anos até R$ 100

Aqui estão as ideias em conta, ótimas para amigas da escola, primas e para quem quer levar um mimo bonito à festa.

${G[0].map(bloco).join('\n')}
## Presente de debutante de R$ 100 a R$ 200

Nesta faixa entram o relógio retrô, os livros em box, o som, as bolsas e os kits mais completos.

${G[1].map(bloco).join('\n')}
## Presente especial para os 15 anos, acima de R$ 200

Para pais, avós e padrinhos, ou para juntar a família e dar um presente que ela vai lembrar por muito tempo.

${G[2].map(bloco).join('\n')}
## Qual Presente Combina com o Jeito Dela?

Ainda em dúvida? Pense no que mais faz os olhos dela brilharem.

### A que vive com fone no ouvido

Música acompanha o dia inteiro. Para ela:

${lista(['B0GRD9844Q', 'B0CRTF579W', 'B0FPNXM7TF', 'B0H1BG5J3L', 'B076BPW77T'])}

### A artista e a escritora

Tem sempre um caderno rabiscado por perto:

${lista(['B0H6XQWZXR', 'B0091GATMI', 'B0F2W2VT9V', '858057837X', 'B0HL8Y6Z52'])}

### A leitora

Ela some por horas e volta com cara de quem viveu outra vida:

${lista(['858235763X', '6555326077', 'B0DS6HSXMD'])}

### A que ama registrar tudo

Foto da comida, do céu e de todas as amigas:

${lista(['B0BX8V5SDW', 'B095S4K3JH', 'B07R1XJNT9'])}

### A que gosta de se arrumar

Cada saída é uma ocasião:

${lista(['B0GL4H337K', 'B07JNHN2WH', 'B000GAYQJ0', 'B07V1FXKTW', 'B0F2TPQGFD', 'B0BPTRGJXG'])}

## Vale a Pena Dar Joia no Aniversário de 15 Anos?

Vale quando ela gosta de usar. A joia é o presente que fica, atravessa os anos e vira história para contar. Uma peça delicada tem mais chance de sair da caixa do que algo grande e chamativo.

Se ela quase não usa acessório, não force. Uma câmera, um instrumento ou uma viagem em família podem marcar muito mais. E, se quiser juntar os dois, entregue a joia pequena junto com o presente que ela realmente pediu.

## Como Entregar um Presente de 15 Anos

Junte quinze bilhetinhos, um de cada pessoa querida ou um para cada ano de vida, e coloque na mesma caixa do presente. É simples e quase sempre rende lágrima.

Outra ideia é fazer a entrega em etapas, com pistas pela casa. Se houver festa, combine um horário mais calmo para que ela abra com atenção, longe da correria.

## Perguntas Frequentes

### O que dar de presente para menina de 15 anos?

Joia delicada, câmera instantânea, fone de ouvido, livros, itens para o quarto e material de arte costumam agradar. O melhor é escolher pelo que ela já gosta de fazer.

### O que dar para uma debutante?

Para a debutante, funcionam bem as lembranças que ficam: colar, relógio, diário para registrar os próximos anos, porta-joias e câmera instantânea com álbum.

### Qual presente de 15 anos dar para quem não vai ter festa?

Vale pensar em experiência e em cantinho: toca-discos, ukulele, luzes para o quarto, mochila para um passeio especial ou uma noite de filme com projetor.

### Qual lembrança barata dar para uma menina de 15 anos?

Pulseiras, o kit de body splash, a luminária e o diário são ideias em conta e bonitas. Um bilhete escrito à mão deixa qualquer uma delas especial.

### O que a madrinha ou o padrinho pode dar nos 15 anos?

Uma peça para guardar, como a joia ou o relógio, costuma ser a escolha mais marcante. Outra opção é o presente grande que ela pediu, com uma carta junto.

### O que dar de presente para menino de 15 anos?

Fone sem fio, caixa de som, relógio retrô, ukulele, kit de desenho e livros de aventura servem muito bem para eles também.

### Posso dar maquiagem ou skincare para uma adolescente?

Pode, desde que seja suave e que os pais concordem. Prefira produtos para pele jovem e confira se ela tem alergia ou faz algum tratamento.

## Quinze Anos, um Presente para Lembrar

Não precisa ser o presente mais caro da festa. O que fica é a sensação de que alguém reparou em quem ela está se tornando. Escolha com carinho, escreva duas linhas e entregue com um abraço demorado.

Se quiser mais ideias, veja a lista de presente para quem gosta de ler, a de presente para quem vai viajar e a de presente barato. Para o irmão mais novo, temos presente para menino de 9 anos.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], f = F[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
    lojas: { amazon: { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: +f.nota.replace(',', '.'), avaliacoes: +f.avaliacoes.replace(/\./g, '') }, ...(ML && ML[a] ? { ml: ML[a] } : {}), ...(SH && SH[a] ? { shopee: SH[a] } : {}) } };
});
// capa indicada pela A.G. (Magnific 7310624), recortada em 3:2 com extras/capa.js
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Adolescente sorrindo com um buquê de flores, ideias de presente para menina de 15 anos', largura: 1400, altura: 933, credito: 'Magnific' };
const temCapa = fs.existsSync(path.join(raiz, capa.src));
const post = {
  slug: SLUG, status: temCapa && ML && SH ? 'agendado' : 'rascunho', data: '2027-01-21', publicar: '2027-01-21T07:00:00-03:00',
  titulo: 'Presente para menina de 15 anos: 30 ideias para acertar',
  titleTagCompleto: 'Presente para menina de 15 anos: 30 ideias para acertar',
  desc: 'Presente para menina de 15 anos: joias, câmera, livros, quarto e música, com ideias para debutante em três faixas de preço, com ou sem festa.',
  palavraChave: KW,
  categorias: ['idade'], cat: 'Idade', trilha: 'idade', trilhaAtual: 'Menina de 15 anos', cor: 'rosa', pre: 'm15-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente de 15 anos, com ou sem festa'], ['3 faixas de preço', 'até R$ 100, de R$ 100 a R$ 200 e acima de R$ 200'], ML && SH ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 29/12/2026']],
  pouco: [[idx('B0GL4H337K') - 1, 'Melhor no geral', 'Uma joia delicada que marca a data.'], [idx('B0DS6HSXMD') - 1, 'Melhor custo', 'Deixa o quarto aconchegante gastando pouco.'], [idx('B0BX8V5SDW') - 1, 'Presente especial', 'A foto da festa na mão, na mesma hora.']],
  posNemTodo: null,
  marcas: ['alguém reparou em quem ela está se tornando', 'Um bilhete escrito à mão'],
  links: [['presente para quem gosta de ler', 'presente-para-quem-gosta-de-ler.html'], ['presente para quem vai viajar', 'presente-para-quem-vai-viajar.html'], ['presente barato', 'presente-barato.html'], ['presente para menino de 9 anos', 'presente-para-menino-de-9-anos.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'menina-15-anos'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
const rec = path.join(__dirname, 'menina-15-anos-recorte-v2.json');
if (!fs.existsSync(rec)) fs.writeFileSync(rec, JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => {
  for (const t of T) {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) continue;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
