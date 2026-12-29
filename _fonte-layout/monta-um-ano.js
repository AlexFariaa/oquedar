// Monta conteudo/posts/presente-de-um-ano-de-namoro/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Amazon lida em 28/12/2026: pesquisa-um-ano-namoro-candidatos.json (30 itens aprovados pela A.G. em 29/12; 31 a 34 são reservas).
// Mercado Livre e Shopee entram sozinhos quando existirem pesquisa-um-ano-ml.js e pesquisa-um-ano-shopee.js (n -> [preço, link, ...]).
const fs = require('fs'), path = require('path');
const SLUG = 'presente-de-um-ano-de-namoro', HOJE = '2026-12-28', KW = 'presente de um ano de namoro', raiz = path.join(__dirname, '..');
const I = require('./pesquisa-um-ano-namoro-candidatos.json').itens.slice(0, 30), F = Object.fromEntries(I.map(x => [x.asin, x])), TX = require('./textos-um-ano.js');
const loja = n => { const a = path.join(__dirname, `pesquisa-um-ano-${n}.js`); return fs.existsSync(a) ? require(a) : null; };
const ML = loja('ml'), SH = loja('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B081SNX9YG|album-our-adventure-book|Álbum Our Adventure Book|Memórias,Romântico|Reúne o primeiro ano;Continua sendo preenchido|Pede fotos impressas|Álbum Our Adventure Book, presente de um ano de namoro para guardar fotos
B0HTCVT843|alianca-vivara-life-forever|Aliança Life Forever, Vivara|Joia,Compromisso|Marca conhecida;Desenho delicado|Precisa saber o número do dedo|Aliança Vivara Life Forever em prata
B09Y9K73SK|telescopio-uranum-pegasus-1|Telescópio Uranum Pegasus-1|Experiência,Céu|Noites diferentes a dois;Vem com tripé|Valor alto|Telescópio astronômico Uranum Pegasus-1 com tripé e bolsa
B008SBKTZ4|perfume-lancome-la-vie-est-belle|Perfume La Vie est Belle|Perfume,Para ela|Clássico marcante;Vira memória|É um cheiro doce|Perfume feminino Lancôme La Vie est Belle
B0B2FF47R5|mapa-de-raspar-150-encontros|Mapa de raspar com 150 encontros|Encontros,Parede|Programas para o ano todo;Divertido de usar|Moldura à parte|Mapa de raspar com 150 encontros para casais
B0BX8XKNYK|camera-instax-mini-12|Câmera Instax Mini 12|Fotos,Passeios|Foto na mão na hora;Fácil de usar|Filme comprado à parte|Câmera instantânea Fujifilm Instax Mini 12 branca
B07P8VWZ9Y|relogio-technos-masculino-couro|Relógio Technos masculino|Relógio,Para ele|Visual clássico;Pulseira de couro|Estilo sóbrio|Relógio masculino Technos com pulseira de couro marrom
B0DTHZQWKC|pijama-de-cetim-casal|Pijama de cetim para casal|Casal,Aconchego|Combina sem exagero;Cara arrumada|Precisa acertar os tamanhos|Casal usando pijama de cetim preto combinando
B0C67RMG3R|wolff-par-de-tacas-de-cristal|Par de taças Wolff|Jantar a dois,Brinde|Elegantes;Servem para muitos brindes|Grandes para armário pequeno|Par de taças de cristal Wolff para vinho
8550704253|livro-escrevi-um-livro-sobre-nos|Livro Escrevi um livro sobre nós|Livro,Personalizado|Muito pessoal;Em conta|Pede tempo para preencher|Livro Escrevi um livro sobre nós para preencher a dois
B07XYD8NYS|brinco-argola-rommanel|Argolas Rommanel|Joia,Para ela|Delicadas;Sem número para acertar|São pequenas|Brinco de argola Rommanel banhado a ouro
B081ZB6XRB|vitrola-chrome-bluetooth|Vitrola Chrome com Bluetooth|Música,Casa|Visual retrô;Toca pelo celular|Discos à parte|Vitrola retrô Chrome marrom com Bluetooth
B0F4DWJKT4|jogo-quem-do-casal|Jogo Quem do Casal?|Jogo,Diversão|Rende risada;Serve com amigos|Precisa de gente animada|Jogo de cartas Quem do Casal, presente de um ano de namoro divertido
B0CHTJPKW1|porta-retrato-duplo-amo-muito|Porta-retrato duplo|Fotos,Decoração|Duas fases lado a lado;Base de madeira|Só comporta duas fotos|Porta-retrato duplo com a frase amo muito
B09532P5P4|perfume-azzaro-pour-homme|Perfume Azzaro Pour Homme|Perfume,Para ele|Clássico;Bom para noite e dia|Perfume é gosto pessoal|Perfume masculino Azzaro Pour Homme
B0DHLHBGSF|lego-art-love-31214|LEGO Art LOVE|LEGO,Decoração|Programa para montar a dois;Enfeita a casa|Valor alto|LEGO Art LOVE 31214 montado ao lado da caixa
B0D73BLCG1|par-de-relogios-para-casal|Par de relógios para casal|Relógio,Casal|Um para cada;Visual combinando|Marca pouco conhecida|Par de relógios para casal dourados com mostrador azul
B0FNC31G81|oxford-kit-2-canecas-porcelana|Canecas de porcelana Oxford|Café,Casal|Sem frase pronta;Uso diário|É um presente simples|Kit com duas canecas de porcelana Oxford
B08TWPJJRX|caixa-explosiva-de-fotos|Caixa explosiva de fotos|Feito à mão,Surpresa|Surpreende ao abrir;Cabe muita lembrança|Dá trabalho para montar|Caixa explosiva de fotos aberta em camadas, presente de um ano de namoro feito à mão
B0CHWHZW74|colar-medalhao-com-foto|Colar medalhão com foto|Joia,Personalizado|Leva a foto do casal;Cheio de significado|Acabamento simples|Colar com medalhão de coração que guarda foto
B0D2NQK7LT|kit-de-pintura-para-casal|Kit de pintura para casal|Encontro,Criativo|Tudo para os dois;Vira lembrança|Faz um pouco de bagunça|Kit de pintura para casal com telas, tintas e cavaletes
B07FRVLGPH|relogio-technos-feminino-dourado|Relógio Technos feminino|Relógio,Para ela|Delicado;Marca conhecida|Só na cor dourada|Relógio feminino Technos dourado com pulseira de malha
B0BX2NXZCN|kit-para-fazer-velas-aromaticas|Kit para fazer velas|Experiência,Criativo|Programa calmo a dois;Deixa lembrança|Pede atenção com o calor|Kit para fazer velas aromáticas em casa
B0FDK26ZPV|lumai-tabua-de-frios-coracao|Tábua de frios Lumai|Jantar a dois,Receber em casa|Forma um coração;Serve os amigos também|Ocupa a mesa|Tábua de frios Lumai em formato de coração com queijos e frutas
B07TKVHZL8|pulseira-de-couro-chainshouse|Pulseira de couro ChainsHouse|Acessório,Para ele|Discreta;Combina com tudo|Precisa medir o pulso|Pulseira masculina de couro trançado preto
B07D64P6RM|quebra-cabeca-grow-recanto-dos-cisnes|Quebra-cabeça Grow|Programa a dois,Em conta|Várias noites juntos;Em conta|Pede paciência|Quebra-cabeça Grow Recanto dos Cisnes de 1000 peças
B0BGQL5B3Q|lego-buque-flores-silvestres-10313|Buquê de flores LEGO|LEGO,Flores|Não murcha;Montagem a dois|Vaso não vem junto|LEGO Buquê de Flores Silvestres, presente de um ano de namoro com flores
B0FC5S16YM|porta-retrato-digital-frameo|Porta-retrato digital Frameo|Fotos,Distância|Recebe fotos pelo celular;Bom para quem mora longe|Precisa de wi-fi|Porta-retrato digital Frameo exibindo foto de família
B0GVN24DBL|cesta-de-piquenique-para-dois|Cesta de piquenique para dois|Passeio,Casal|Vem com mesa e manta;Já vira programa|Valor alto|Cesta de piquenique de vime para duas pessoas com mesa e manta
B07QN1H9TK|mala-de-bordo-santino|Mala de bordo Santino|Viagem,Útil|Quatro rodinhas;Anima a próxima viagem|Precisa de espaço para guardar|Mala de bordo Santino cinza com detalhes caramelo`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
const T = I.map(x => { const t = D[x.asin]; if (!t || t.length !== 7 || !TX[x.asin]) throw new Error('falta ' + x.asin); return t; });
if (T.length !== 30 || Object.keys(D).length !== 30 || Object.keys(TX).length !== 30) throw new Error('contagem');
const dec = s => +String(s).replace(/[^0-9,]/g, '').replace(',', '.');
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = t => `### ${idx(t[0])}. ${t[2]}\n\n${TX[t[0]].split('¶').join('\n\n')}\n`;
const faixa = (a, b) => T.slice(a - 1, b).map(bloco).join('\n');
const lista = s => s.split(' ').map(a => '- ' + D[a][2]).join('\n');
const texto = `# Presente de um ano de namoro: 30 ideias que marcam a data

Um ano. Já teve a primeira viagem ou a promessa dela, a primeira discussão boba, a música que virou de vocês e aquele apelido que ninguém de fora entende.

Por isso o primeiro aniversário pede um pouco mais de cuidado. Não precisa ser caro. Precisa mostrar que você lembra do que viveram e que quer continuar.

Escolher um presente de um ano de namoro fica mais fácil quando você pensa em três caminhos. O primeiro é guardar a história: fotos, cartas e lembranças. O segundo é viver alguma coisa juntos: um jantar, um piquenique, uma tarde criando algo. O terceiro é dar algo que a pessoa vai usar e, a cada uso, lembrar de você, como uma joia, um relógio ou um perfume.

Reunimos 30 ideias passando por esses três caminhos, para ela, para ele e para o casal. Tem opção em conta, como um livro para preencher à mão, e presente para quem quer caprichar.

Antes de rolar a lista, faça um exercício rápido: qual foi o melhor dia de vocês neste ano? A resposta costuma esconder o presente certo.

## Como escolhemos estes presentes de 1 ano de namoro

Procuramos presentes que tenham a ver com tempo juntos. Ficaram de fora brindes genéricos e itens íntimos.

Misturamos lembranças, programas a dois, joias delicadas e coisas para usar no dia a dia. Também olhamos a avaliação de quem comprou sempre que ela existe, e avisamos quando há algum detalhe para conferir antes.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presentes para guardar a história de vocês

As primeiras ideias misturam memória, joia e experiência, para quem quer que o aniversário fique registrado.

${faixa(1, 10)}
## Ideias para comemorar o aniversário de namoro a dois

Aqui entram os presentes que rendem tempo junto, além de opções para quem quer algo para usar sempre.

${faixa(11, 20)}
## Mais ideias de presente de 1 ano de namoro

Para fechar, tem programa para fazer em casa, passeio e coisas que já apontam para o segundo ano.

${faixa(21, 30)}
## Qual Presente de Aniversário de Namoro Combina com Vocês?

Cada casal comemora de um jeito. Veja em qual deles vocês se encaixam.

### O casal que guarda tudo

Para quem tem ingresso antigo na carteira e milhares de fotos no celular:

${lista('B081SNX9YG 8550704253 B0BX8XKNYK B08TWPJJRX B0CHTJPKW1')}

### O casal que prefere viver a ganhar coisas

O presente é o tempo junto, com um empurrão para sair da rotina:

${lista('B0B2FF47R5 B0GVN24DBL B0D2NQK7LT B09Y9K73SK B0BX2NXZCN')}

### Quem gosta de joia e acessório

Algo para usar quase todo dia e lembrar de quem deu:

${lista('B0HTCVT843 B07XYD8NYS B07FRVLGPH B07P8VWZ9Y B07TKVHZL8')}

### Namoro à distância

Vale o que aproxima mesmo de longe e o que prepara o próximo encontro:

${lista('B0FC5S16YM 8550704253 B07QN1H9TK B0CHWHZW74')}

## Presente de um ano de namoro por faixa de preço

Para gastar até cerca de R$ 130, há o livro para preencher, o quebra-cabeça, as canecas, o álbum, o mapa de encontros e o jogo de cartas.

Entre R$ 130 e R$ 300, aparecem as joias, as taças, a tábua de frios, o kit de velas e o buquê de montar.

Acima disso ficam a câmera instantânea, a vitrola, o porta-retrato digital, o piquenique completo e o telescópio. São presentes para quando o orçamento permite, e nenhum deles vale mais do que um gesto pensado.

## Vale a Pena Dar Presente de Um Ano de Namoro?

Vale. O primeiro aniversário é um marco, e um presente mostra que ele também importa para você.

Só convém combinar antes se o casal costuma trocar presentes. Assim ninguém fica sem graça, e dá até para definir um teto de gasto. Se o dinheiro estiver curto, uma carta bem escrita e um jantar feito em casa já fazem a data valer.

## O Que Escrever no Cartão de Um Ano de Namoro

Comece por uma lembrança concreta: o lugar do primeiro encontro, uma frase que a pessoa disse, um dia difícil em que ela esteve ao seu lado. Depois conte o que mudou em você neste ano. Termine com um desejo para o próximo.

Três ou quatro linhas escritas à mão bastam. O que emociona é a verdade, e não o tamanho do texto.

## Perguntas Frequentes

### O que dar de presente de um ano de namoro?

Algo que converse com a história do casal: um álbum de fotos, um livro para preencher, uma aliança delicada, um programa a dois ou um porta-retrato com o antes e o agora.

### Qual presente de 1 ano de namoro dar para o namorado?

Relógio, perfume, pulseira de couro, vitrola e mala de viagem agradam bastante. Se ele for romântico, o livro para preencher e o buquê de montar costumam surpreender.

### O que dar de aniversário de namoro para a namorada?

Argolas, relógio dourado, perfume, colar com foto e a caixa explosiva de lembranças são boas escolhas. Um bilhete à mão melhora qualquer uma delas.

### Qual presente dar para os dois usarem juntos?

Par de relógios, pijama combinando, canecas, taças e a cesta de piquenique são pensados para o casal.

### Quanto gastar no presente de um ano de namoro?

Não há regra. Nesta lista os valores vão de cerca de R$ 35 a pouco mais de R$ 830, e o melhor valor é o que cabe no seu bolso sem aperto.

### Precisa dar aliança no primeiro ano de namoro?

Não. A aliança faz sentido quando os dois gostam da ideia. Se houver dúvida, converse antes ou escolha outra joia.

### Como comemorar um ano de namoro gastando pouco?

Refaçam o primeiro encontro, cozinhem em casa ou façam um piquenique com o que já têm. Junte um presente em conta e uma carta.

## O Melhor Presente de Namoro é o que Conta a História de Vocês

No fim, a pessoa vai lembrar de como se sentiu: do bilhete, do lugar, da risada na hora de abrir. Escolha o que tem a ver com vocês e entregue sem pressa.

Se quiser rever o começo, veja as ideias de presente para 1 mês de namoro. Para outras datas do casal, passe pelo guia de presente para o Dia dos Namorados e pela lista de presente de Natal para namorado. E, para quem ainda está no começo, há o presente para ficante.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['rosa', 'lavanda', 'pessego'];
const produtos = T.map((t, i) => {
  const x = F[t[0]], lojas = { amazon: { url: `https://www.amazon.com.br/dp/${t[0]}?tag=oquedar09-20`, preco: dec(x.preco), verificado: HOJE, ...(x.nota ? { nota: dec(x.nota), avaliacoes: dec(x.avaliacoes) } : {}) } };
  if (ML && ML[i + 1]) { const [p, url, n, av] = ML[i + 1]; lojas.ml = { url, preco: p, verificado: ML.data, ...(n ? { nota: n, avaliacoes: av } : {}) }; }
  if (SH && SH[i + 1]) { const [p, url] = SH[i + 1]; lojas.shopee = { url, preco: p, verificado: SH.data }; }
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]], lojas };
});
// capa indicada pela A.G.: https://www.magnific.com/br/fotos-gratis/casal-de-tiro-medio-comemorando-aniversario_40133174.htm
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Casal comemorando aniversário, ideias de presente de um ano de namoro', largura: 1400, altura: 933, credito: 'Magnific' };
const pronto = fs.existsSync(path.join(raiz, capa.src)) && ML && SH;
const post = {
  slug: SLUG, status: pronto ? 'agendado' : 'rascunho', data: '2027-01-12', publicar: '2027-01-12T07:00:00-03:00',
  titulo: 'Presente de um ano de namoro: 30 ideias que marcam a data',
  titleTagCompleto: 'Presente de um ano de namoro: 30 ideias que marcam a data',
  desc: 'Presente de um ano de namoro para ela, para ele e para o casal: fotos, joias e programas a dois, de cerca de R$ 35 a R$ 830.',
  palavraChave: KW,
  categorias: ['namoro', 'relacionamento'], cat: 'Namoro · Relacionamento', trilha: 'namoro', trilhaAtual: '1 ano de namoro', cor: 'rosa', pre: 'um-ano-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente de um ano de namoro, para ela, para ele e para o casal'], ['4 estilos', 'de quem guarda tudo a quem namora à distância'], [ML && SH ? '3 lojas comparadas' : 'Preços da Amazon', ML && SH ? 'Amazon, Mercado Livre e Shopee' : 'conferidos em 28/12/2026']],
  pouco: [[idx('B081SNX9YG') - 1, 'Para guardar a história', 'O primeiro ano em um só lugar.'], [idx('8550704253') - 1, 'Melhor custo', 'Emociona e pesa pouco no bolso.'], [idx('B0B2FF47R5') - 1, 'Para viver a dois', 'Encontros para o ano inteiro.']],
  posNemTodo: null,
  marcas: ['mostrar que você lembra do que viveram', 'qual foi o melhor dia de vocês neste ano'],
  links: [['presente para 1 mês de namoro', 'presente-1-mes-de-namoro.html'], ['presente para o Dia dos Namorados', 'presente-dia-dos-namorados.html'], ['presente de Natal para namorado', 'presente-de-natal-para-namorado.html'], ['presente para ficante', 'presente-para-ficante.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
// conferências
const baixo = texto.toLowerCase(), erro = m => { throw new Error(m); };
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) erro('trecho não achado: ' + m);
if (post.titleTagCompleto.length < 50 || post.titleTagCompleto.length > 60) erro('title ' + post.titleTagCompleto.length);
if (post.desc.length < 120 || post.desc.length > 150) erro('meta ' + post.desc.length);
for (const l of texto.split('\n')) if (/^#/.test(l) && l.replace(/^#+ /, '').length > 70) erro('heading longo ' + l);
for (const [a, t] of Object.entries(TX)) { if (/\d(?! ano)|avalia|estrelas de nota/.test(t)) console.warn('ficha técnica?', a, t.match(/.{0,20}(\d|avalia).{0,10}/)[0]); const n = t.split(/\s+/).length; if (n < 75 || n > 135) console.warn('tamanho', a, n); }
const orig = path.join(raiz, '_originais-imagens', 'um-ano'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
const AJUSTE = {};
fs.writeFileSync(path.join(__dirname, 'um-ano-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...(AJUSTE[t[0]] || {}) }))));
(async () => {
  await Promise.all(T.map(async t => { const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) return; const r = await fetch(F[t[0]].img.replace(/\._AC_UL320_|\._AC_SL1000_/, '._AC_SL1500_')); if (!r.ok) erro('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); }));
  console.log(post.status, 'fotos', fs.readdirSync(orig).length, 'title', post.titleTagCompleto.length, 'meta', post.desc.length, 'palavras', texto.split(/\s+/).length, 'kw', baixo.split(KW).length - 1, 'kw nos itens', Object.values(TX).filter(t => t.toLowerCase().includes(KW)).length, 'ML', ML ? Object.keys(ML).length - 1 : 0, 'Shopee', SH ? Object.keys(SH).length - 1 : 0);
})();
