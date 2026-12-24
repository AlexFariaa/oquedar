// Monta conteudo/posts/presente-para-ficante/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Amazon lida em 24/12/2026 (Playwright): pesquisa-ficante-candidatos.json, já na ordem aprovada pela A.G. (livros e LEGOs do meio para o fim).
// Mercado Livre e Shopee entram sozinhos quando existirem pesquisa-ficante-ml.js e pesquisa-ficante-shopee.js (n -> [preço, link, ...]).
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-ficante', HOJE = '2026-12-24', KW = 'presente para ficante', raiz = path.join(__dirname, '..');
const I = require('./pesquisa-ficante-candidatos.json').itens, F = Object.fromEntries(I.map(x => [x.asin, x])), TX = require('./textos-ficante.js');
const loja = n => { const a = path.join(__dirname, `pesquisa-ficante-${n}.js`); return fs.existsSync(a) ? require(a) : null; };
const ML = loja('ml'), SH = loja('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B0DGMBN1XK|rosa-eterna-na-cupula-com-luz|Rosa eterna na cúpula com luz|Romântico,Decoração|Não murcha;Luz delicada à noite|É peça de enfeite|Rosa vermelha eterna em cúpula com luzes, presente para ficante
B0C67W6L63|wolff-par-de-tacas-de-vinho|Par de taças de vinho Wolff|Jantar a dois,Casa|Já vem com convite;Elegante|Pede cuidado na hora de lavar|Par de taças de vinho Wolff Intensio
B0DYL3JXQY|kit-2-velas-aromaticas-lavanda-e-baunilha|Kit 2 velas aromáticas lavanda e baunilha|Aconchego,Mimo|Cria clima;Fácil de agradar|Nem todo mundo gosta de cheiro no ambiente|Kit com duas velas aromáticas de lavanda e baunilha
B081SNX9YG|album-our-adventure-book|Álbum Our Adventure Book|Memórias,Romântico|Guarda ingressos e fotos;Fica mais especial com o tempo|Pede fotos impressas|Álbum de fotos Our Adventure Book com capa em relevo
B0BB83RVFH|wolff-kit-fondue-para-dois|Kit fondue para duas pessoas|Jantar a dois,Inverno|Já vira programa;Não ocupa espaço|Só serve porções pequenas|Aparelho de fondue Wolff vermelho para duas pessoas
B0GL4H337K|colar-e-brincos-ponto-de-luz|Colar e brincos ponto de luz|Joia,Delicado|Combina com tudo;Vem na caixinha|Veja antes se a pessoa usa acessórios|Colar e brincos ponto de luz com caixinha, presente romântico para ficante
B0DSXYB3PD|projetor-astronauta-de-galaxia|Projetor astronauta de galáxia|Quarto,Diversão|Transforma o quarto;Rende foto|Só faz efeito no escuro|Projetor astronauta que cria céu de galáxia no quarto
B0GH4Y1745|caixa-coracoes-de-chocolate-gramado|Caixa de corações de chocolate Gramado|Doce,Romântico|Já vem com laço;Romântica e leve|É pequena, acaba rápido|Caixa com corações de chocolate e laço vermelho, da Chocolataria Gramado
B07HMGFT2M|varal-de-fotos-com-luzinhas|Varal de fotos com luzinhas|Memórias,Em conta|Deixa o quarto aconchegante;Muito pessoal|As fotos são por sua conta|Varal de fotos com luzes de LED e prendedores
B0FPNTYB2L|jbl-go-essential-2-azul|Caixa de som JBL Go Essential 2|Música,Dia a dia|Vai para todo lugar;Usa quase todo dia|É pequena para festa grande|Caixa de som portátil JBL Go Essential 2 azul
B0FNRXHL41|lego-girassois-40524|LEGO Girassóis|LEGO,Flores|Dá para montar a dois;Não murcha|O vaso não vem junto|LEGO Girassóis 40524 montado ao lado da caixa, presente criativo para ficante
B0FDHS48C5|lumai-tabua-de-frios-para-dividir|Tábua de frios Lumai para dividir|Jantar a dois,Receber em casa|Vira programa para dois;Vem com acessórios|Precisa de espaço para guardar|Tábua de frios Lumai em bambu com queijos, frutas e talheres
8563536753|novo-puxa-conversa|Novo puxa conversa|Se conhecer,Em conta|Rende boas conversas;Serve para qualquer fase|Precisa de gente a fim de conversar|Caixa de cartas Novo puxa conversa, com perguntas para trocar ideias
B08WLKJ48S|wolff-xicaras-com-pires-de-coracao|Xícaras de café com pires de coração|Café,Delicado|Detalhe romântico;Lindas na mesa|São de cafezinho, não de caneca cheia|Xícaras de café Wolff Pearl com pires em formato de coração
B0CGY3FHDR|lego-creator-camera-retro-31147|LEGO Câmera Retrô 3 em 1|LEGO,Criativo|Vira outros modelos;Linda na estante|Não tira foto de verdade|LEGO Creator Câmera Retrô 31147 com rolo de filme
B0BSHCYV49|kit-caipirinha-com-coqueteleira|Kit caipirinha com coqueteleira|Drinks,Receber em casa|Diversão garantida;Bonito no bar|As bebidas não vêm junto|Kit caipirinha com coqueteleira, socador e dosador em inox
8550704253|livro-escrevi-um-livro-sobre-nos|Livro Escrevi um livro sobre nós|Livro,Personalizado|Muito pessoal;Você completa as páginas|Pede tempo para preencher|Capa do livro para preencher Escrevi um livro sobre nós
B0D57WJN47|luminaria-cogumelo-bola-de-cristal|Luminária cogumelo na bola de cristal|Quarto,Diferente|Muda de cor;Ninguém dá igual|Luz mais decorativa do que de leitura|Luminária de cogumelos em bola de cristal com luz azul
B0FNRYHWF4|lego-rosas-40460|LEGO Rosas|LEGO,Romântico|Uma para cada um;Romântico sem peso|O vaso não vem junto|LEGO Rosas 40460 com duas rosas vermelhas montadas
B0CGZ8V9CQ|rosas-preservadas-na-cupula|Arranjo de rosas preservadas na cúpula|Flores,Data especial|Tem presença;Não pede cuidado|Preço mais alto que o de um buquê|Arranjo de rosas preservadas em cúpula de vidro com luz
B0C3JJ3678|hygge-game-cartas-de-conversa|Hygge Game: cartas de conversa|Se conhecer,Leve|Sem ganhador nem pressão;Serve com amigos|Precisa de gente a fim de conversar|Hygge Game, cartas de conversa para se conhecer melhor, presente para ficante
B0B5TQDJD2|kit-abridor-de-vinho-eletrico|Kit abridor de vinho elétrico|Vinho,Útil|Sem briga com a rolha;Vem completo|Precisa recarregar|Kit abridor de vinho elétrico com acessórios
B0FMS7CRHX|lego-botanicals-margaridas-11508|LEGO Margaridas|LEGO,Delicado|Coloridas e delicadas;Montagem tranquila|O vaso não vem junto|LEGO Botanicals Margaridas 11508 ao lado da caixa
B0B1N25GPT|mapa-mundi-de-raspar-com-bandeiras|Mapa-múndi de raspar|Viagem,Parede|Puxa planos;Diferente|A moldura não vem junto|Mapa-múndi de raspar preto e dourado com bandeiras
6555662786|livro-desculpe-o-exagero|Livro Desculpe o exagero, mas não sei sentir pouco|Livro,Romântico|Título que já é recado;Fácil de ler|É para quem gosta de sentimento|Capa do livro Desculpe o exagero, mas não sei sentir pouco, de Geffo Pinheiro
B0GC94RH4S|copo-termico-stanley-stacking-preto|Copo térmico Stanley 473 ml|Dia a dia,Útil|Usa todo dia;Agrada muita gente|Precisa do seu toque romântico|Copo térmico Stanley Stacking preto
B0DJ19VGDD|lego-botanicals-mini-orquidea-10343|LEGO Mini Orquídea|LEGO,Presente especial|Elegante na sala;Não precisa regar|Um dos mais caros da lista|LEGO Botanicals Mini Orquídea 10343 montada no vaso
B0FQPDT9WV|porta-copos-disco-de-vinil|Porta-copos de disco de vinil|Música,Lembrancinha|Divertido;Em conta|Sozinho é mais simples|Porta-copos em formato de disco de vinil colorido
8525406384|livro-cem-sonetos-de-amor-neruda|Livro Cem sonetos de amor, Pablo Neruda|Livro,Poesia|Clássico romântico;Baratinho|O título já fala de amor|Capa do livro Cem sonetos de amor, de Pablo Neruda
B0CHLBTPG7|poster-de-raspar-100-filmes|Pôster de raspar 100 filmes|Filme,Parede|Programa para muitos encontros;Bonito na parede|Títulos em inglês|Pôster de raspar com 100 filmes e tubo de presente`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
const T = I.map(x => { const t = D[x.asin]; if (!t || t.length !== 7 || !TX[x.asin]) throw new Error('falta ' + x.asin); return t; });
if (T.length !== 30 || Object.keys(D).length !== 30 || Object.keys(TX).length !== 30) throw new Error('contagem');
const dec = s => +String(s).replace(/[^0-9,]/g, '').replace(',', '.');
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = t => `### ${idx(t[0])}. ${t[2]}\n\n${TX[t[0]].split('¶').join('\n\n')}\n`;
const faixa = (a, b) => T.slice(a - 1, b).map(bloco).join('\n');
const lista = s => s.split(' ').map(a => '- ' + D[a][2]).join('\n');
const texto = `# Presente para ficante: 30 ideias românticas sem exagero

Vocês ainda não namoram, mas já existe uma música, uma piada interna e uma mensagem de bom dia que faz falta quando não chega. Aí aparece o aniversário, o Natal ou uma quinta-feira qualquer, e vem a pergunta: será que eu dou alguma coisa?

A dúvida é justa. Um presente grande demais pode assustar. Um presente sem graça pode dar a impressão de que você nem pensou. E ninguém quer estragar uma fase tão gostosa por causa de um embrulho.

Escolher um presente para ficante é achar esse meio do caminho. Ele pode ser romântico, sim. Pode ter flor, vela, vinho e livro de poesia. O que ele não precisa é parecer um pedido de casamento.

O que funciona nessa fase são as coisas que mostram atenção: algo de que a pessoa falou de passagem, um programa para fazerem juntos, um detalhe que só quem está conhecendo de verdade repararia.

Pensando nisso, reunimos 30 ideias para homem e para mulher, da lembrancinha em conta ao presente para uma data especial. Tem flores que não murcham, coisas para um jantar a dois, lugares para guardar as primeiras fotos e até cartas para vocês se conhecerem melhor.

Antes de escolher, pense em uma pergunta só: qual foi a última coisa que fez essa pessoa sorrir do seu lado? A resposta costuma apontar para o presente certo.

## Como escolhemos estes presentes para ficante

Procuramos coisas com romance, mas que não colocam ninguém contra a parede. Por isso ficaram de fora alianças, itens íntimos e aquelas canecas com declaração pronta.

Demos preferência ao que rende um momento a dois ou ao que a pessoa usa e lembra de você. Também olhamos as notas e os comentários de quem comprou, e avisamos no texto quando existe algum detalhe para prestar atenção.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente romântico para ficante, na medida certa

Aqui estão as ideias que criam clima sem precisar de discurso. Servem para o primeiro presente, para um aniversário ou para aquele encontro que você quer deixar mais bonito.

${faixa(1, 10)}
## Presentes criativos para quem você está conhecendo

Nesta parte entram os presentes que viram programa: montar, conversar, brindar, assistir a um filme. É a melhor desculpa para marcar o próximo encontro.

${faixa(11, 20)}
## Mais ideias do que dar para ficante no aniversário ou sem data

Para quem já passou das primeiras semanas e conhece um pouco melhor os gostos do outro, estas ideias acertam pelo detalhe.

${faixa(21, 30)}
## Qual Presente Combina com o Momento de Vocês?

O tempo de vocês juntos ajuda muito na escolha.

### Vocês acabaram de se conhecer

Vá de lembrancinha leve, que agrada e não cobra nada:

${lista('B0DYL3JXQY B0C3JJ3678 B0FQPDT9WV B0GH4Y1745 B0DSXYB3PD')}

### Vocês se veem toda semana

Já dá para dar algo que vire hábito dos dois:

${lista('B0BB83RVFH B0C67W6L63 B0FNRXHL41 B0FDHS48C5 B0BSHCYV49')}

### Está quase virando namoro

Pode caprichar no romance, que a pessoa vai entender:

${lista('B0DGMBN1XK B081SNX9YG 8550704253 B0GL4H337K B0CGZ8V9CQ')}

### A pessoa é mais prática do que romântica

Escolha algo útil e deixe o carinho para o bilhete:

${lista('B0FPNTYB2L B0GC94RH4S B0B5TQDJD2 B0B1N25GPT')}

## Vale a Pena Dar Presente para Ficante?

Vale, desde que venha de um lugar sincero. Ninguém precisa esperar um título para fazer um carinho em quem faz bem. Se você viu uma coisa na rua e lembrou da pessoa, esse já é um bom motivo.

O cuidado é com a expectativa. Dê porque você quer dar, e não para receber algo em troca ou apressar uma conversa. Quando o presente chega leve, a outra pessoa também fica à vontade.

E, se bater a insegurança, comece pequeno. Uma vela, um livro com um trecho marcado ou uma caixa de chocolate dizem bastante coisa.

## O Que Escrever no Bilhete para um Ficante

O bilhete faz metade do presente, e quanto mais simples, melhor. Você pode citar uma lembrança: "isso aqui é culpa daquela conversa de domingo". Pode brincar: "não se acostuma, mas eu gostei de escolher". Ou pode ser direto: "vi e lembrei de você".

Só fuja das promessas grandes. Nessa fase, uma frase curta escrita à mão vale mais do que um texto inteiro copiado da internet.

## Perguntas Frequentes

### O que dar de presente para ficante?

Algo romântico e leve: flores que não murcham, um par de taças, velas, um álbum de fotos, um livro com dedicatória ou um jogo de cartas para conversar. O melhor é o que tem a ver com alguma coisa que vocês viveram.

### Qual presente dar para um ficante homem?

Caixa de som, kit de caipirinha, copo térmico, pôster de filmes, LEGO e abridor de vinho agradam bastante. Se ele for romântico, a rosa na cúpula e os livros também valem, porque homem gosta de ganhar flor.

### O que dar de aniversário para uma ficante?

O colar com brincos ponto de luz, o arranjo de rosas preservadas e o LEGO Mini Orquídea têm cara de data especial. Para algo mais simples, as velas e as xícaras com pires de coração são delicadas.

### Quanto gastar em um presente para ficante?

Não existe regra, mas entre R$ 40 e R$ 130 já se encontra muita coisa bonita. Nesta lista, os valores vão de cerca de R$ 25 a pouco mais de R$ 200.

### Qual presente dar para quem você está conhecendo?

Prefira o que cria assunto e não exige intimidade, como o Hygge Game, o projetor de galáxia, um bom chocolate ou um kit de velas.

### Dar presente para ficante assusta?

Costuma assustar quando é caro demais ou quando vem com cobrança. Um mimo pensado com carinho, entregue sem cerimônia, quase sempre é recebido com alegria.

### Precisa dar presente para ficante no Natal ou no Dia dos Namorados?

Não precisa. Se vocês se veem sempre e a vontade existe, uma lembrancinha cai muito bem. No Dia dos Namorados, uma conversa rápida antes evita que só um dos dois chegue de mãos vazias.

## O Melhor Presente para Ficante É o que Mostra que Você Reparou

No fim, a pessoa vai esquecer o preço e lembrar do cuidado. Do bilhete, do jeito que você entregou, da história por trás da escolha. Pode ser uma rosa na cúpula ou um simples porta-copos com o nome de uma música.

Se a história engatar, já deixe separadas as ideias de presente para 1 mês de namoro e o nosso guia de presente para o Dia dos Namorados. Para gastar pouco, veja a lista de presente barato. E, se a pessoa vive com um livro na mão, passe pelo presente para quem gosta de ler.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['rosa', 'lavanda', 'pessego'];
const produtos = T.map((t, i) => {
  const x = F[t[0]], lojas = { amazon: { url: `https://www.amazon.com.br/dp/${t[0]}?tag=oquedar09-20`, preco: dec(x.preco), verificado: HOJE, nota: dec(x.nota), avaliacoes: +x.avaliacoes } };
  if (ML && ML[i + 1]) { const [p, url, n, av] = ML[i + 1]; lojas.ml = { url, preco: p, verificado: ML.data, ...(n ? { nota: n, avaliacoes: av } : {}) }; }
  if (SH && SH[i + 1]) { const [p, url] = SH[i + 1]; lojas.shopee = { url, preco: p, verificado: SH.data }; }
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]], lojas };
});
// capa indicada pela A.G.: https://www.magnific.com/br/fotos-gratis/close-up-casal-fofo-com-flor_14121021.htm
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Casal sorrindo com uma flor, ideias de presente para ficante', largura: 1400, altura: 933, credito: 'Magnific' };
const pronto = fs.existsSync(path.join(raiz, capa.src)) && ML && SH;
const post = {
  slug: SLUG, status: pronto ? 'agendado' : 'rascunho', data: '2027-01-04', publicar: '2027-01-04T07:00:00-03:00',
  titulo: 'Presente para ficante: 30 ideias românticas sem exagero',
  titleTagCompleto: 'Presente para ficante: 30 ideias românticas sem exagero',
  desc: 'Presente para ficante sem clima de compromisso: flores que não murcham, jantar a dois, livros e mimos para homem e mulher, a partir de R$ 25.',
  palavraChave: KW,
  categorias: ['namoro', 'relacionamento'], cat: 'Namoro · Relacionamento', trilha: 'namoro', trilhaAtual: 'Ficante', cor: 'rosa', pre: 'ficante-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente para ficante, para homem e para mulher'], ['4 momentos', 'de quem acabou de se conhecer a quem está quase namorando'], [ML && SH ? '3 lojas comparadas' : 'Preços da Amazon', ML && SH ? 'Amazon, Mercado Livre e Shopee' : 'conferidos em 24/12/2026']],
  pouco: [[idx('B0DGMBN1XK') - 1, 'Melhor no geral', 'Romântica, bonita e não murcha.'], [idx('B07HMGFT2M') - 1, 'Melhor custo', 'Carinho de sobra gastando pouco.'], [idx('B0C3JJ3678') - 1, 'Para se conhecer melhor', 'As cartas começam a conversa por vocês.']],
  posNemTodo: null,
  marcas: ['achar esse meio do caminho', 'coisas que mostram atenção'],
  links: [['presente para 1 mês de namoro', 'presente-1-mes-de-namoro.html'], ['presente para o Dia dos Namorados', 'presente-dia-dos-namorados.html'], ['presente barato', 'presente-barato.html'], ['presente para quem gosta de ler', 'presente-para-quem-gosta-de-ler.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
// conferências
const baixo = texto.toLowerCase(), erro = m => { throw new Error(m); };
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) erro('trecho não achado: ' + m);
if (post.titleTagCompleto.length < 50 || post.titleTagCompleto.length > 60) erro('title ' + post.titleTagCompleto.length);
if (post.desc.length < 120 || post.desc.length > 150) erro('meta ' + post.desc.length);
for (const l of texto.split('\n')) if (/^#/.test(l) && l.replace(/^#+ /, '').length > 70) erro('heading longo ' + l);
for (const [a, t] of Object.entries(TX)) { if (/\d|avalia|estrelas de nota/.test(t)) console.warn('ficha técnica?', a, t.match(/.{20}(\d|avalia).{10}/)); const n = t.split(/\s+/).length; if (n < 85 || n > 135) console.warn('tamanho', a, n); }
const orig = path.join(raiz, '_originais-imagens', 'ficante'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
const FOTO = [], AJUSTE = { // velas: branco entre as flores; projetor, livro e copo: borda quase branca que não pode vazar
  B0DYL3JXQY: { limite: 222, erode: 1 }, B0DSXYB3PD: { modo: 'recorte', furos: false, erode: 2, limite: 236 }, '8525406384': { modo: 'recorte', furos: false, erode: 4, limite: 250 }, B0GC94RH4S: { furos: false, erode: 8, limite: 253 } };
fs.writeFileSync(path.join(__dirname, 'ficante-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: FOTO.includes(t[0]) ? 'foto' : 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...(AJUSTE[t[0]] || {}) }))));
(async () => {
  await Promise.all(T.map(async t => { const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) return; const r = await fetch(F[t[0]].img); if (!r.ok) erro('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); }));
  console.log(post.status, 'fotos', fs.readdirSync(orig).length, 'title', post.titleTagCompleto.length, 'meta', post.desc.length, 'palavras', texto.split(/\s+/).length, 'kw', baixo.split(KW).length - 1, 'kw nos itens', Object.values(TX).filter(t => t.toLowerCase().includes(KW)).length, 'ML', ML ? Object.keys(ML).length - 1 : 0, 'Shopee', SH ? Object.keys(SH).length - 1 : 0);
})();
