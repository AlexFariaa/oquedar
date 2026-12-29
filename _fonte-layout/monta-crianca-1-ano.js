// Monta conteudo/posts/presente-para-crianca-de-1-ano/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 28/12/2026 (Playwright): pesquisa-crianca-1-ano-candidatos.json (30 principais + reservas).
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-crianca-de-1-ano', HOJE = '2026-12-28', KW = 'sugestão de presente para criança de 1 ano', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-crianca-1-ano-candidatos.json').map(x => [x.asin, x])), TX = require('./textos-crianca-1-ano.js');
// lojas.ml e lojas.shopee por ASIN, quando a pesquisa existir
const le = l => fs.existsSync(path.join(__dirname, `pesquisa-crianca-1-ano-${l}.js`)) ? require(`./pesquisa-crianca-1-ano-${l}.js`) : null, ML = le('ml'), SH = le('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B0DFMX9RHP|bicicleta-de-equilibrio-buba-com-som|Bicicleta de equilíbrio Buba com som|Andar,Passeio|Sem pedal, no ritmo da criança;Tem luz e som|Funciona com pilhas|Bicicleta de equilíbrio Buba com som para bebê, sem pedais
B0083F2XDQ|mega-bloks-blocos-com-sacola|Mega Bloks 60 blocos com sacola|Montar,Sem pilha|Peças grandes;Sacola para guardar|Ocupa o chão da sala|Mega Bloks com 60 blocos grandes e sacola, sugestão de presente para criança de 1 ano
8537612464|livro-de-banho-amiguinhos-da-fazenda|Livro de banho Amiguinhos da Fazenda|Banho,Leitura|Pode molhar;Muito em conta|História bem curtinha|Livro de banho Amiguinhos da Fazenda, com bichos na capa
B07NDCGFR4|piano-do-cachorrinho-fisher-price|Piano do Cachorrinho Fisher-Price|Música,Luzes|Recompensa cada toque;Canções e números|Usa pilhas|Piano do Cachorrinho Fisher-Price com teclas coloridas
B07PXN3S35|pescaria-de-banho-buba|Pescaria de tubarão Buba|Banho,Água|Diverte no banho;Treina a pontaria|Precisa secar bem|Pescaria de tubarão Buba para o banho, com rede e animais
B0D7DKWKBK|album-do-bebe-argolado-cicero|Álbum do bebê argolado Cícero|Lembrança,Fotos|Guarda o primeiro ano;Presente de padrinhos|É mais para os pais|Álbum do bebê argolado Cícero com capa clara ilustrada
B0C5P24MFM|andador-de-empurrar-com-mesinha|Andador de empurrar com mesinha 2 em 1 Multmaxx|Andar,Atividades|A criança empurra em pé;Vira mesinha|Pilhas não vêm junto|Andador de empurrar Multmaxx que vira mesinha de atividades
B088HWJNLK|matrioska-bichitos-elka|Matrioska Bichitos Elka|Encaixe,Sem pilha|Encaixa e empilha;Ocupa pouco espaço|Peças menores pedem olho|Matrioska Bichitos Elka com bichos coloridos de encaixar
6561262131|box-primeira-biblioteca-10-livrinhos|Box Primeira Biblioteca, 10 livrinhos|Leitura,Coleção|Dez temas diferentes;Livros pequenos|Some fácil pela casa|Box Primeira Biblioteca com dez livrinhos infantis
B07DD65NGG|tambor-aprender-e-brincar-fisher-price|Tambor Aprender e Brincar Fisher-Price|Música,Movimento|Música e contagem;Gasta energia|Barulhento|Tambor Aprender e Brincar Fisher-Price com luzes e baqueta
B07QBJBHQ9|bola-de-pelucia-com-chocalho-buba|Bola de pelúcia com chocalho Buba|Bola,Macia|Pode brincar dentro de casa;Presente em conta|Brincadeira simples|Bola de pelúcia com chocalho Buba, macia e colorida
B0F9FJCV7B|kit-pegada-do-bebe-com-moldura|Kit de pegada com moldura|Lembrança,Decoração|Registra mão e pé;Bonito na parede|Pensado para bebês menores|Kit de pegada do bebê com moldura e almofadas de tinta
B0FNGD2NG4|triciclo-maral-moto-trail|Triciclo Maral Moto Trail 2 em 1|Passeio,Presente grande|Começa com haste de empurrar;Dura vários anos|Precisa de adulto conduzindo|Triciclo Maral Moto Trail com haste, ideia de presente para criança de 1 ano
B07KFHHB6L|cubo-didatico-grande-mercotoys|Cubo didático grande Mercotoys|Encaixe,Atividades|Várias brincadeiras nos lados;Ensina formas|Peças soltas para guardar|Cubo didático grande Mercotoys com formas de encaixar
B0CGRYQNVB|kit-mustela-miniaturas|Kit de miniaturas Mustela|Cuidado,Passeio|Útil para os pais;Vem com necessaire|Confirme alergias antes|Kit de miniaturas Mustela para cuidado do bebê em necessaire
6556541168|livro-as-meias-do-sr-raposo|As meias do sr. Raposo|Leitura,Abas|Procura divertida;Ótimo antes de dormir|Abas pedem mão leve|Capa do livro As meias do sr. Raposo, com a raposa em destaque
B00SO7H0BS|zebra-blocos-surpresa-fisher-price|Zebra Blocos Surpresa Fisher-Price|Aprender,Causa e efeito|Balança ao receber blocos;Peças coloridas|Usa pilha|Zebra Blocos Surpresa Fisher-Price com blocos coloridos
B0CGF7NP5M|carrinho-dino-de-friccao-buba|Carrinho Dino de fricção Buba|Carrinho,Sem pilha|Anda sozinho ao empurrar;Barato|Brincadeira curta|Carrinho Dino de fricção Buba com rodas grandes
B09CLT95YJ|meu-primeiro-pandeiro-buba|Meu Primeiro Pandeiro Buba|Música,Sem pilha|Leve;Fácil de segurar|Faz barulho|Meu Primeiro Pandeiro Buba, sugestão de presente para criança de 1 ano
B0GG4XQ1SF|poltroninha-infantil-com-bandeja|Poltroninha com bandeja Plasútil|Rotina,Quarto|Cantinho próprio;Fácil de limpar|Usar só no chão|Poltroninha infantil Plasútil com bandeja
B0DH9WGZRV|carrinho-de-atividades-com-martelo-buba|Carrinho de atividades com martelo Buba|Encaixe,Coordenação|Várias brincadeiras em um;Dá para empurrar|Usa pilhas|Carrinho de atividades Buba com bolinhas, formas e martelo
8537645362|livro-tocar-e-sentir-selva|Livro para tocar e sentir: Selva|Leitura,Sensorial|Texturas em cada página;Muito em conta|Poucas páginas|Livro para tocar e sentir com animais da selva na capa
B0CX2VRHKJ|tablet-cresce-comigo-fisher-price|Tablet Cresce Comigo Fisher-Price|Aprender,Passeio|Fala em português;Sem internet|Usa pilhas|Tablet de brinquedo Cresce Comigo Fisher-Price com botões coloridos
B0FS8SYDY7|toalha-de-banho-com-capuz-astronauta|Toalha com capuz de astronauta Papi|Banho,Útil|Capuz quentinho;Usada todo dia|Não é brinquedo|Toalha de banho infantil Papi com capuz de astronauta
B08TT7686G|boneca-de-pano-juju|Boneca de pano Juju Zip|Faz de conta,Abraço|Macia;Sem pilha|Conferir os enfeites|Boneca de pano Juju Zip Toys com vestido colorido
B0DVCFLYDP|kit-refeicao-de-silicone-buba|Kit refeição de silicone Buba|Alimentação,Rotina|Fácil de lavar;Ajuda a comer sozinho|Não é brinquedo|Kit refeição de silicone Buba com babador, prato e colher
B077PZ6L7C|apoiador-de-andar-zebra-fisher-price|Apoiador de andar Zebra Fisher-Price|Andar,Atividades|Acompanha os primeiros passos;Luz e música|Usa pilhas|Apoiador de andar Zebra Fisher-Price com painel de atividades
B07849WZSJ|cubos-de-empilhar-toyster|Cubos de empilhar Toyster|Montar,Macios|Não machucam na queda;Vão ao banho|Torre cai fácil|Cubos de empilhar Toyster com números e bichos
B0CGVN1X9T|luminaria-de-tomada-com-sensor-buba|Luminária de tomada com sensor Buba|Quarto,Noite|Acende sozinha;Barata|É um item para adultos instalarem|Luminária de tomada Buba em formato de estrela com sensor
B0CGF75XZB|cubo-de-atividades-7-em-1-buba|Cubo de atividades 7 em 1 Buba|Atividades,Sem pilha|Muitas brincadeiras;Não usa pilha|Elásticos pedem conferência|Cubo de atividades 7 em 1 Buba com xilofone e engrenagens`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  '8537612464 B09CLT95YJ B07849WZSJ B0CGF7NP5M 6561262131 B07QBJBHQ9 B07PXN3S35 8537645362 B0CGVN1X9T 6556541168',
  'B0083F2XDQ B07DD65NGG B08TT7686G B0DVCFLYDP B088HWJNLK B0CX2VRHKJ B0FS8SYDY7 B07KFHHB6L B0CGRYQNVB B00SO7H0BS B0GG4XQ1SF B0CGF75XZB',
  'B0C5P24MFM B07NDCGFR4 B0D7DKWKBK B0DFMX9RHP B0DH9WGZRV B077PZ6L7C B0F9FJCV7B B0FNGD2NG4',
].map(g => g.split(' '));
const preco = a => +F[a].preco.replace(/[^0-9,]/g, '').replace(',', '.');
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a]) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 50, p <= 50 || p > 150, p <= 150][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
// idade indicada no anúncio, escrita para quem lê
const IDADE = {
  B0DFMX9RHP: 'de 12 meses a 4 anos', B0083F2XDQ: 'a partir de 12 meses', 8537612464: 'a partir de 6 meses', B07NDCGFR4: 'de 6 meses a 3 anos', B07PXN3S35: 'de 6 meses a 2 anos',
  B0D7DKWKBK: 'registra de 0 a 12 meses (lembrança para a família)', B0C5P24MFM: 'a partir de 9 meses', B088HWJNLK: 'de 9 meses a 2 anos', 6561262131: 'a partir de 1 ano', B07DD65NGG: 'a partir de 6 meses',
  B07QBJBHQ9: 'de 3 a 36 meses', B0F9FJCV7B: 'para os adultos usarem (não é brinquedo)', B0FNGD2NG4: 'o anúncio indica até 6 anos; com 1 ano, só com a haste e um adulto', B07KFHHB6L: 'de 12 meses a 3 anos', B0CGRYQNVB: 'produto de cuidado, usado pelos adultos',
  6556541168: 'de 1 a 3 anos', B00SO7H0BS: 'de 6 meses a 3 anos', B0CGF7NP5M: 'a partir de 12 meses', B09CLT95YJ: 'de 6 a 18 meses', B0GG4XQ1SF: 'a partir de 6 meses (móvel, não é brinquedo)',
  B0DH9WGZRV: 'de 12 meses a 2 anos', 8537645362: 'a partir de 12 meses', B0CX2VRHKJ: 'de 12 meses a 3 anos', B0FS8SYDY7: 'bebê (não é brinquedo)', B08TT7686G: 'de 0 a 3 anos',
  B0DVCFLYDP: 'de 6 meses a 2 anos (não é brinquedo)', B077PZ6L7C: 'de 6 meses a 3 anos', B07849WZSJ: 'de 8 a 30 meses', B0CGVN1X9T: 'item de quarto, instalado por adultos', B0CGF75XZB: 'a partir de 6 meses',
};
const bloco = a => { if (!IDADE[a]) throw new Error('idade ' + a); return `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n\nIdade indicada: ${IDADE[a]}.\n`; };
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Sugestão de presente para criança de 1 ano: 30 ideias

O convite chegou, o bolo já tem tema e você está aí pensando no que levar. Um aninho é uma festa curiosa: o aniversariante muitas vezes prefere o papel de presente, e quem comemora de verdade são os pais, que sobreviveram ao primeiro ano.

Só que dá para acertar. Nessa idade a criança está descobrindo o próprio corpo: engatinha rápido, fica em pé se segurando, arrisca os primeiros passos, bate uma coisa na outra para ouvir o som e coloca quase tudo na boca. O melhor presente acompanha essas descobertas e aguenta o entusiasmo.

Por isso, a regra número um aqui é a segurança. Demos preferência a brinquedos com idade indicada a partir de 12 meses ou antes disso, e anotamos a idade em cada item. Alguns presentes da lista não são brinquedos (toalha, kit de cuidado, lembrança) e avisamos isso também.

Reunimos 30 ideias para menino e menina, a partir de cerca de R$ 12: tem livro de banho, carrinho, instrumento, andador de empurrar, álbum para guardar o primeiro ano e coisas úteis para os pais.

Se você não sabe o que a família já tem, vá de livro, bola ou brinquedo de banho: esses nunca sobram. Se conhece bem a casa, um presente maior, dividido entre tios e padrinhos, costuma ser o mais lembrado.

As sugestões estão separadas por faixa de preço. Se estiver com pressa, pule para a parte dos tipos de criança, mais abaixo.

## Como escolhemos cada presente para um aninho

Olhamos primeiro a idade informada no anúncio. Ficaram de fora brinquedos para 3 anos ou mais, itens com ímã ou peças miúdas, fios compridos e andador em que o bebê fica sentado ou pendurado.

Depois, demos preferência a marcas conhecidas e a produtos bem avaliados por quem comprou, e misturamos os estilos. Nada aqui é separado por menino ou menina: cubo, bola, boneca e carrinho servem para qualquer criança.

Nenhuma lista substitui o olhar de quem cuida. Confira o selo do Inmetro na embalagem, o estado das peças e a tampa das pilhas antes de entregar, e brinque sempre por perto. Os preços mudam com frequência, então veja o valor atualizado antes de comprar.

## Lembrancinha e presente para criança de 1 ano até R$ 50

Aqui estão os presentes em conta, ótimos para a festinha do colega, do sobrinho do namorado ou do filho do vizinho. Dois juntos já fazem um pacote caprichado.

${G[0].map(bloco).join('\n')}
## Presentes para 1 aninho de R$ 50 a R$ 150

É a faixa com mais variedade: brinquedo de montar, música, faz de conta e itens de rotina.

${G[1].map(bloco).join('\n')}
## Presente especial de 1 ano, acima de R$ 150

Para avós, padrinhos ou a vaquinha da família. São presentes maiores ou de lembrança, daqueles que aparecem nas fotos.

${G[2].map(bloco).join('\n')}
## Qual Presente Combina com Cada Criança?

Cada bebê tem um jeito. Pense no que ela anda fazendo por aí.

### Quem está quase andando

Se ela já fica em pé se segurando em tudo, ofereça um apoio seguro e um motivo para ir em frente:

${lista(['B0C5P24MFM', 'B077PZ6L7C', 'B0DFMX9RHP', 'B07QBJBHQ9'])}

### Quem adora barulho e música

Para a criança que batuca na mesa e dança sem música:

${lista(['B09CLT95YJ', 'B07DD65NGG', 'B07NDCGFR4'])}

### Quem gosta de encaixar e derrubar

Aquela que passa o dia tirando e colocando coisas em potes:

${lista(['B0083F2XDQ', 'B07849WZSJ', 'B088HWJNLK', 'B07KFHHB6L', 'B0CGF75XZB'])}

### Quem ama a hora do banho

Para prolongar a brincadeira na água:

${lista(['8537612464', 'B07PXN3S35', 'B0FS8SYDY7'])}

### Presente que os pais vão agradecer

Quando a casa já está lotada de brinquedo:

${lista(['B0DVCFLYDP', 'B0CGRYQNVB', 'B0CGVN1X9T', 'B0D7DKWKBK'])}

## Vale a Pena Dar Roupa no Lugar de Brinquedo?

Vale, se você souber o tamanho com folga. Criança dessa idade cresce tão rápido que uma peça certa hoje pode não servir no mês que vem. Se for de roupa, compre um número maior e pense na estação em que ela vai usar.

O brinquedo tem uma vantagem: acompanha a criança por mais tempo. Cubos, livros e bolas continuam interessantes aos 2 anos, só que de outro jeito.

## Como Embrulhar o Presente de um Aninho

Use um papel fácil de rasgar e deixe uma pontinha solta: rasgar é metade da diversão. Evite fitas compridas, lacinhos pequenos e enfeites colados, que acabam na boca.

Uma caixa grande de papelão, mesmo vazia depois, pode virar a atração da festa. E um cartão com um recado para a criança ler quando crescer é o detalhe que os pais guardam.

## Perguntas Frequentes

### O que dar de presente para uma criança de 1 ano?

Blocos grandes, livro de banho ou de textura, bola macia, brinquedo de encaixe, instrumento simples e andador de empurrar são boas escolhas. Confira sempre a idade indicada na embalagem.

### Qual brinquedo é seguro para bebê de 1 ano?

O que tem indicação para 12 meses ou menos, peças grandes, sem ímã, sem fio comprido e com tampa de pilha bem fechada. Selo do Inmetro e marca conhecida ajudam.

### O que dar para menina de 1 ano?

Boneca de pano, blocos, piano de brinquedo, pandeiro, livrinhos e a bicicletinha sem pedal fazem sucesso. Nessa idade, o gosto ainda é por descoberta, não por cor.

### O que dar para menino de 1 ano?

Carrinho de fricção, cubo de atividades, bola, tambor, blocos e brinquedo de banho agradam bastante. Todos os itens da lista servem para menino e menina.

### Qual presente barato para aniversário de 1 ano?

Livro de banho, livro para tocar e sentir, carrinho de fricção, bola de pelúcia, pandeiro e cubos de empilhar custam até R$ 50.

### O que dar de lembrança para os pais no primeiro aniversário?

O álbum do bebê e o kit de pegada com moldura guardam o primeiro ano. São presentes para a família inteira rever depois.

### Pode dar andador de presente?

O andador de empurrar, em que a criança anda atrás segurando, pode ser uma boa. Os modelos em que o bebê fica sentado ou suspenso não entraram na lista, porque a Sociedade Brasileira de Pediatria desaconselha o uso.

## Um Aninho Merece Carinho

Não precisa ser o presente mais caro da festa. Precisa ser seguro, fácil de brincar e escolhido pensando naquela criança. Se puder, sente no chão cinco minutos e brinque junto: isso ela também adora.

Para outras datas, veja as ideias de presente para maternidade, o melhor presente para menino de 3 anos e as sugestões de presente de batizado. E, se o orçamento estiver curto, a lista de presente barato ajuda.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], f = F[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
    lojas: { amazon: { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: +f.nota.replace(',', '.'), avaliacoes: +String(f.avaliacoes).replace(/\D/g, '') }, ...(ML && ML[a] ? { ml: ML[a] } : {}), ...(SH && SH[a] ? { shopee: SH[a] } : {}) } };
});
// capa indicada pela A.G. (Magnific, foto de rawpixel.com), recortada em 3:2 com extras/capa.js
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mão de bebê brincando com carrinho de madeira, sugestão de presente para criança de 1 ano', largura: 1400, altura: 933, credito: 'Magnific' };
const temCapa = fs.existsSync(path.join(raiz, capa.src));
const post = {
  slug: SLUG, status: temCapa && ML && SH ? 'agendado' : 'rascunho', data: '2027-01-14', publicar: '2027-01-14T07:00:00-03:00',
  titulo: 'Sugestão de presente para criança de 1 ano: 30 ideias',
  titleTagCompleto: 'Sugestão de presente para criança de 1 ano: 30 ideias',
  desc: 'Sugestão de presente para criança de 1 ano: 30 brinquedos, livros e mimos com a idade indicada, para menino e menina, a partir de R$ 12.',
  palavraChave: KW,
  categorias: ['idade'], cat: 'Idade', trilha: 'idade', trilhaAtual: '1 ano', cor: 'pessego', pre: 'um-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente para 1 aninho, para menino e menina'], ['3 faixas de preço', 'até R$ 50, de R$ 50 a R$ 150 e acima de R$ 150'], ML && SH ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 28/12/2026']],
  pouco: [[idx('B0083F2XDQ') - 1, 'Melhor no geral', 'Peças grandes que acompanham várias fases.'], [idx('8537612464') - 1, 'Melhor custo', 'Livro de banho por cerca de R$ 11.'], [idx('B0D7DKWKBK') - 1, 'Para guardar', 'O primeiro ano registrado para rever depois.']],
  posNemTodo: null,
  marcas: ['o aniversariante muitas vezes prefere o papel de presente', 'um cartão com um recado para a criança ler quando crescer'],
  links: [['presente para maternidade', 'presente-para-maternidade.html'], ['melhor presente para menino de 3 anos', 'melhor-presente-menino-3-anos.html'], ['presente de batizado', 'presente-de-batizado.html'], ['presente barato', 'presente-barato.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'crianca-1-ano'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
// fotos de cenário ficam inteiras; ajustes de recorte por ASIN depois de conferir
const AJUSTE = { B0CGRYQNVB: { modo: 'recorte' } };
fs.writeFileSync(path.join(__dirname, 'crianca-1-ano-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...(AJUSTE[t[0]] || {}) }))));
(async () => {
  for (const t of T) {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) continue;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
