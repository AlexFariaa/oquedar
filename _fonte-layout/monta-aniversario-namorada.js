// Monta conteudo/posts/presente-de-aniversario-para-namorada/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Amazon lida em 29/12/2026: pesquisa-aniversario-namorada-candidatos.json (30 aprovados pela A.G.; 31 a 34 são reservas).
// Mercado Livre e Shopee: pesquisa-aniversario-namorada-{ml,shopee}.js (n -> [preço, link]).
const fs = require('fs'), path = require('path');
const SLUG = 'presente-de-aniversario-para-namorada', HOJE = '2026-12-29', KW = 'presente de aniversário para namorada', raiz = path.join(__dirname, '..');
const I = require('./pesquisa-aniversario-namorada-candidatos.json').slice(0, 30), F = Object.fromEntries(I.map(x => [x.asin, x])), TX = require('./textos-aniversario-namorada.js');
const loja = n => { const a = path.join(__dirname, `pesquisa-aniversario-namorada-${n}.js`); return fs.existsSync(a) ? require(a) : null; };
const ML = loja('ml'), SH = loja('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B086ZYHJGS|colar-rommanel-mini-coracao|Colar Rommanel com mini coração|Joia,Romântico|Delicado;Combina com tudo|É bem pequeno|Colar Rommanel com mini coração vazado, presente de aniversário para namorada
B01IYBR7X4|perfume-good-girl-carolina-herrera|Perfume Good Girl, Carolina Herrera|Perfume,Noite|Frasco marcante;Vira memória|É um cheiro doce|Perfume feminino Carolina Herrera Good Girl em frasco de salto
B0FMS8TRPD|lego-buque-de-tulipas|LEGO Buquê de Tulipas|LEGO,Flores|Não murcha;Montagem a dois|Vaso não vem junto|LEGO Buquê de Tulipas, presente de aniversário para namorada com flores
B0D9WSCGQT|bolsa-galvani-fidenza|Bolsa transversal Galvani Fidenza|Bolsa,Dia a dia|Couro discreto;Deixa as mãos livres|Tamanho médio para menor|Bolsa transversal Galvani Fidenza em couro preto
B09L3FH1F5|kit-para-fazer-sushi|Kit para fazer sushi em casa|Encontro,Cozinha|Programa a dois;Vem com os utensílios|Ingredientes à parte|Kit para fazer sushi em casa com esteira e utensílios
B0D8JPQKZ1|box-jane-austen-luxo|Box Jane Austen, edição de luxo|Livros,Romance|Bonito na estante;Em conta|Só para quem lê romance|Box de livros Jane Austen em edição de luxo
B07XDM6CJH|colar-ponto-de-luz-rommanel|Colar ponto de luz Rommanel|Joia,Discreto|Parece flutuar;Vai com qualquer roupa|Fio pede cuidado|Colar ponto de luz Rommanel com fio transparente
B07F6LX5CC|modelador-taiff-curves|Modelador de cachos Taiff Curves|Cabelo,Útil|Ondas em casa;Marca conhecida|Precisa conferir a voltagem|Modelador de cachos Taiff Curves preto
B0FRFQ32KC|album-de-recortes-capa-de-linho|Álbum de recortes com capa de linho|Memórias,Feito à mão|Muito pessoal;Cabe de tudo|Pede tempo para montar|Álbum de recortes Joyberg com capa de linho e foto do casal
B0GRD9844Q|fone-jbl-tune-530bt|Fone JBL Tune 530BT lavanda|Música,Dia a dia|Sem fio;Cor delicada|Fica sobre a orelha|Fone de ouvido JBL Tune 530BT lavanda
B00RIZHZEE|kit-granado-pink-pes|Kit spa para os pés Granado Pink|Autocuidado,Em conta|Vira uma sessão a dois;Em conta|É um mimo pequeno|Kit Granado Pink de spa para os pés
B0DF36N6QN|bolsa-tote-gocase|Bolsa tote Gocase|Bolsa,Rotina|Cabe muita coisa;Leve|Grande para quem gosta de pouco|Bolsa tote Gocase preta com alça de ombro
B0FMJFZM6W|porta-retrato-digital-frameo|Porta-retrato digital Frameo|Fotos,Distância|Recebe fotos pelo celular;Bom para quem mora longe|Precisa de wi-fi|Porta-retrato digital Frameo exibindo foto de família
B000P20R8I|perfume-fantasy-britney-spears|Perfume Fantasy, Britney Spears|Perfume,Doce|Frasco divertido;Rende elogio|Doce demais para alguns|Perfume feminino Fantasy Britney Spears em frasco rosa
B00004THXI|aquarela-winsor-newton-cotman|Aquarela Winsor & Newton de bolso|Arte,Hobby|Cabe na mochila;Marca respeitada|Papel vem à parte|Estojo de aquarela Winsor & Newton Cotman de bolso
B0B1NTQ5V4|brinco-rommanel-flor|Brinco de flor Rommanel|Joia,Romântico|Ilumina o rosto;Sem número para acertar|Desenho chama atenção|Brinco Rommanel em forma de flor com zircônia
B0GQCDYR4Y|roupao-feminino-microfibra|Roupão feminino felpudo|Aconchego,Banho|Macio;Cara de hotel|Precisa acertar o tamanho|Roupão feminino felpudo rosa claro
B0G5P9T131|camera-instax-mini-13|Câmera Instax Mini 13 rosa|Fotos,Passeios|Foto na mão na hora;Fácil de usar|Filme comprado à parte|Câmera instantânea Fujifilm Instax Mini 13 rosa
B095M1NJXH|carteira-aldo-preta|Carteira ALDO preta|Acessório,Útil|Visual arrumado;Uso diário|É um presente discreto|Carteira feminina ALDO preta
B0F94FPBYM|luminaria-3d-com-foto|Luminária com a foto de vocês|Personalizado,Decoração|Única;Enfeita de dia e de noite|Leva preparo|Luminária 3D personalizada com foto, presente de aniversário para namorada
B0CQ28Z6CW|perfume-lacoste-pour-femme|Perfume Lacoste Pour Femme|Perfume,Suave|Cheiro leve;Cabe na bolsa|Fixação mais discreta|Perfume feminino Lacoste Pour Femme
B0H2Q85QMP|kit-de-pintura-para-casal|Kit de pintura para casal|Encontro,Criativo|Tudo para os dois;Vira lembrança|Cartas em inglês|Kit de pintura para casal com duas telas e cavaletes
B0BTHRMZV4|copo-stanley-quencher-rosa|Copo Stanley Quencher rosa|Copo,Dia a dia|Alça e canudo;Uso diário|É bem grande|Copo térmico Stanley Quencher rosa com canudo
6559243036|box-romances-emily-henry|Box de romances Emily Henry|Livros,Romance|Várias histórias;Ótimo para maratonar|Só para quem lê romance|Box de livros de romance de Emily Henry
B09SM2RRPQ|relogio-technos-feminino-rose|Relógio Technos feminino rosé|Relógio,Marcante|Elegante;Vem com colar e brincos|Valor alto|Relógio feminino Technos rosé com colar e brincos
B0FXTPDFBF|kit-velas-italian-gelato|Kit com 3 velas Italian Gelato|Casa,Em conta|Perfuma o ambiente;Em conta|É um presente pequeno|Kit de três velas aromáticas em potes coloridos
B0CRF6X2M9|diario-de-viagens-do-casal|Diário de viagens do casal|Viagem,Casal|Guarda planos e fotos;Serve por anos|Páginas em inglês|Diário de viagens para casal com capa decorada
B0GV2HQDBB|bolsa-tiracolo-bostanten|Bolsa tiracolo Bostanten|Bolsa,Passeio|Pequena e moderna;Vai do dia à noite|Cabe só o essencial|Bolsa tiracolo pequena Bostanten
B0BX2NXZCN|kit-para-fazer-velas-aromaticas|Kit para fazer velas|Experiência,Criativo|Programa calmo a dois;Deixa lembrança|Pede atenção com o calor|Kit para fazer velas aromáticas em casa
B0G1RJSNPX|colar-com-inicial-stella|Colar com inicial Stella|Joia,Em conta|Pessoal;Em conta|Escolha a letra com atenção|Colar dourado com letra inicial, presente de aniversário para namorada`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
const T = I.map(x => { const t = D[x.asin]; if (!t || t.length !== 7 || !TX[x.asin]) throw new Error('falta ' + x.asin); return t; });
if (T.length !== 30 || Object.keys(D).length !== 30 || Object.keys(TX).length !== 30) throw new Error('contagem');
const dec = s => +String(s).replace(/[^0-9,]/g, '').replace(',', '.');
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = t => `### ${idx(t[0])}. ${t[2]}\n\n${TX[t[0]].split('¶').join('\n\n')}\n`;
const faixa = (a, b) => T.slice(a - 1, b).map(bloco).join('\n');
const lista = s => s.split(' ').map(a => '- ' + D[a][2]).join('\n');
const texto = `# Presente de aniversário para namorada: 30 ideias lindas

O aniversário dela está chegando e você quer ver aquela cara. Não a do "ah, legal", e sim a de quem percebe que você prestou atenção.

Escolher um presente de aniversário para namorada dá um frio na barriga porque o dia é só dela. No aniversário de namoro, a comemoração é dos dois. Aqui, quem está no centro é ela: o gosto, a rotina, as vontades que ela solta no meio de uma conversa e depois esquece que falou.

Por isso, antes do preço, vale puxar pela memória. Ela reclamou da bolsa descosturando? Mostrou um copo num vídeo? Disse que queria aprender a pintar? Parou na frente de uma vitrine de joias? Cada uma dessas frases é um presente quase pronto.

Se nada vier à cabeça, pense no jeito dela. Tem a namorada caseira, que fica feliz com um roupão macio, um livro e uma vela acesa. Tem a que adora se arrumar e vai amar um perfume ou um brinco. Tem a que prefere fazer alguma coisa a ganhar alguma coisa, e aí um programa a dois vale mais do que qualquer caixa bonita. E tem a sentimental, que guarda ingresso de cinema na carteira e vai chorar com uma foto de vocês.

Reunimos 30 ideias passando por todos esses jeitos, com joias, perfumes, bolsas, livros, lembranças personalizadas e coisas para viver juntos. Há mimos em conta, para quem está apertado, e presentes para quem quer caprichar em uma data especial.

Leia com ela na cabeça. Quando uma ideia fizer você sorrir sozinho, é um bom sinal.

## Como escolhemos estes presentes

Procuramos coisas com cara de presente, daquelas que ela não compraria num dia qualquer ou que compraria e ficaria feliz de ganhar. Ficaram de fora itens de mercado, utensílios de obrigação e peças íntimas.

Misturamos estilos e preços, e avisamos quando há um detalhe para conferir antes, como voltagem, tamanho ou idioma. Os valores mudam com frequência, então veja o preço atualizado antes de comprar.

## Presentes de aniversário para namorada que emocionam

As primeiras ideias vão da joia delicada ao programa feito em casa, para quem quer marcar o dia.

${faixa(1, 10)}
## Ideias de presente para namorada que ela vai usar

Agora entram os mimos para a rotina dela, além de fotos, arte e autocuidado.

${faixa(11, 20)}
## Mais ideias para o aniversário da namorada

Para fechar, há lembranças feitas a dois, livros, acessórios e opções que cabem em qualquer bolso.

${faixa(21, 30)}
## Qual Presente Combina com a Sua Namorada?

Se ficou na dúvida entre várias ideias, comece pelo jeito dela.

### A romântica

Guarda bilhete, foto e ingresso, e se emociona com detalhe:

${lista('B086ZYHJGS B0FRFQ32KC B0F94FPBYM B0FMS8TRPD B0D8JPQKZ1')}

### A vaidosa

Gosta de se arrumar e repara em cada acessório:

${lista('B01IYBR7X4 B0B1NTQ5V4 B07F6LX5CC B09SM2RRPQ B0CQ28Z6CW')}

### A que prefere viver momentos

O presente é a tarde ou a noite que vocês passam juntos:

${lista('B09L3FH1F5 B0H2Q85QMP B0BX2NXZCN B0CRF6X2M9')}

### A prática

Ama o que facilita o dia e não fica parado na gaveta:

${lista('B0BTHRMZV4 B0DF36N6QN B095M1NJXH B0D9WSCGQT B0GRD9844Q')}

## Presente de aniversário para namorada por faixa de preço

Para gastar até cerca de R$ 130, há o box de Jane Austen, o de Emily Henry, o álbum de recortes, o kit para os pés, a luminária com foto, as velas e o colar com inicial.

Entre R$ 130 e R$ 250, aparecem joias, bolsas, o copo térmico, o fone, a aquarela, o roupão, o modelador e os kits para criar a dois.

Acima disso ficam o perfume Good Girl, o buquê de tulipas, o kit de sushi, o relógio, o porta-retrato digital e a câmera instantânea. São ótimos quando o orçamento permite, mas nenhum vale mais do que um gesto pensado.

## Vale a Pena Fazer Surpresa no Aniversário Dela?

Vale, desde que seja do jeito que ela gosta. Para algumas, um café da manhã na cama com o presente ao lado é perfeito. Outras ficam sem graça com muita gente olhando e preferem um jantar só de vocês.

Se você não sabe, escolha a surpresa pequena. Um bilhete escondido na bolsa de manhã, uma música mandada no meio do dia e o presente à noite já fazem o aniversário parecer planejado.

## Como Embrulhar e o Que Escrever no Cartão

Não precisa de laço perfeito. Papel simples, uma fita e o nome dela escrito à mão resolvem. Se o presente for pequeno, coloque dentro de uma caixa maior com pétalas, fotos ou o doce preferido.

No cartão, fuja do "parabéns, felicidades". Conte uma coisa que você admira nela e uma lembrança deste ano. Termine com um convite para algo que vocês ainda vão fazer. Três linhas verdadeiras bastam.

## Perguntas Frequentes

### O que dar de presente de aniversário para namorada?

Algo ligado ao gosto dela: uma joia delicada, um perfume, uma bolsa, um livro ou uma lembrança com a foto de vocês. O que mais emociona é perceber que você prestou atenção.

### Qual presente simples e romântico dar para a namorada?

O colar com inicial, o box de romances, o álbum de recortes e a luminária com foto são simples e cheios de significado.

### O que dar para uma namorada que já tem tudo?

Prefira um momento: fazer sushi, pintar telas ou criar velas juntos. A lembrança da noite é um presente que ela ainda não tem.

### Quanto gastar no presente da namorada?

Não existe regra. Nesta lista os valores vão de cerca de R$ 55 a pouco mais de R$ 520, e o certo é o que cabe no seu bolso sem aperto.

### O que dar no primeiro aniversário dela durante o namoro?

Vá no delicado e evite exageros. Uma joia pequena, um livro ou um buquê de montar mostram carinho sem deixar ninguém sem jeito.

### Como presentear uma namorada à distância?

Um porta-retrato que recebe fotos pelo celular, um livro com dedicatória ou um fone para as ligações encurtam a saudade.

### Dá para presentear com perfume sem saber o gosto dela?

Dá, mas é arriscado. Olhe o frasco que ela usa hoje e procure um cheiro parecido. Na dúvida, escolha outra ideia.

## O Melhor Presente é o que Mostra que Você Conhece Ela

No fim, ela vai lembrar de como se sentiu naquele dia. Escolha com carinho, entregue sem pressa e esteja presente de verdade.

Se o namoro está no começo, veja as ideias de presente para 1 mês de namoro ou de presente para ficante. Para a data do casal, há a lista de presente de um ano de namoro. E guarde também o guia de presente para o Dia dos Namorados, além das ideias de presente para mulheres para as próximas ocasiões.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['rosa', 'lavanda', 'pessego'];
const produtos = T.map((t, i) => {
  const x = F[t[0]], lojas = { amazon: { url: `https://www.amazon.com.br/dp/${t[0]}?tag=oquedar09-20`, preco: dec(x.preco), verificado: HOJE, ...(x.nota ? { nota: dec(x.nota), avaliacoes: dec(x.avaliacoes) } : {}) } };
  if (ML && ML[i + 1]) { const [p, url] = ML[i + 1]; lojas.ml = { url, preco: p, verificado: ML.data }; }
  if (SH && SH[i + 1]) { const [p, url] = SH[i + 1]; lojas.shopee = { url, preco: p, verificado: SH.data }; }
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]], lojas };
});
// capa indicada pela A.G.: https://www.magnific.com/br/fotos-gratis/casal-de-tiro-medio-comemorando-aniversario_40133168.htm
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Casal comemorando com bolo, ideias de presente de aniversário para namorada', largura: 1400, altura: 933, credito: 'Magnific' };
const pronto = fs.existsSync(path.join(raiz, capa.src)) && ML && SH;
const post = {
  slug: SLUG, status: pronto ? 'agendado' : 'rascunho', data: '2027-01-19', publicar: '2027-01-19T07:00:00-03:00',
  titulo: 'Presente de aniversário para namorada: 30 ideias lindas',
  titleTagCompleto: 'Presente de aniversário para namorada: 30 ideias lindas',
  desc: 'Presente de aniversário para namorada: 30 ideias com joias, perfumes, livros e programas a dois, para cada jeito e bolso.',
  palavraChave: KW,
  categorias: ['namoro', 'relacionamento'], cat: 'Namoro · Relacionamento', trilha: 'namoro', trilhaAtual: 'Aniversário dela', cor: 'rosa', pre: 'niver-nam-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente de aniversário para namorada, do mimo ao presente caprichado'], ['4 estilos', 'da romântica à prática'], [ML && SH ? '3 lojas comparadas' : 'Preços da Amazon', ML && SH ? 'Amazon, Mercado Livre e Shopee' : 'conferidos em 29/12/2026']],
  pouco: [[idx('B086ZYHJGS') - 1, 'Para emocionar', 'Um coração para ela usar sempre.'], [idx('B0G1RJSNPX') - 1, 'Melhor custo', 'Pessoal e leve no bolso.'], [idx('B09L3FH1F5') - 1, 'Para viver a dois', 'Uma noite diferente em casa.']],
  posNemTodo: null,
  marcas: ['você prestou atenção', 'um presente quase pronto'],
  links: [['presente para 1 mês de namoro', 'presente-1-mes-de-namoro.html'], ['presente para ficante', 'presente-para-ficante.html'], ['presente de um ano de namoro', 'presente-de-um-ano-de-namoro.html'], ['presente para o Dia dos Namorados', 'presente-dia-dos-namorados.html'], ['presente para mulheres', 'presente-para-mulheres.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
// conferências
const baixo = texto.toLowerCase(), erro = m => { throw new Error(m); };
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) erro('trecho não achado: ' + m);
if (post.titleTagCompleto.length < 50 || post.titleTagCompleto.length > 60) erro('title ' + post.titleTagCompleto.length);
if (post.desc.length < 120 || post.desc.length > 150) erro('meta ' + post.desc.length);
for (const l of texto.split('\n')) if (/^#/.test(l) && l.replace(/^#+ /, '').length > 70) erro('heading longo ' + l);
for (const [a, t] of Object.entries(TX)) { if (/\d|avalia|estrelas de nota/.test(t)) console.warn('ficha técnica?', a, t.match(/.{0,20}(\d|avalia).{0,10}/)[0]); const n = t.split(/\s+/).length; if (n < 75 || n > 135) console.warn('tamanho', a, n); }
const orig = path.join(raiz, '_originais-imagens', 'aniversario-namorada'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
// fio transparente some no recorte: foto inteira
const AJUSTE = { B07XDM6CJH: { modo: 'foto' } };
fs.writeFileSync(path.join(__dirname, 'aniversario-namorada-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...(AJUSTE[t[0]] || {}) }))));
(async () => {
  await Promise.all(T.map(async t => { const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) return; const r = await fetch(F[t[0]].img.replace(/\._AC_UL320_|\._AC_SL1000_/, '._AC_SL1500_')); if (!r.ok) erro('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); }));
  console.log(post.status, 'fotos', fs.readdirSync(orig).length, 'title', post.titleTagCompleto.length, 'meta', post.desc.length, 'palavras', texto.split(/\s+/).length, 'kw', baixo.split(KW).length - 1, 'kw nos itens', Object.values(TX).filter(t => t.toLowerCase().includes(KW)).length, 'ML', ML ? Object.keys(ML).length - 1 : 0, 'Shopee', SH ? Object.keys(SH).length - 1 : 0);
})();
