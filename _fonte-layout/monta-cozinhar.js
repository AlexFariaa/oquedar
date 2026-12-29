// Monta conteudo/posts/presente-para-quem-gosta-de-cozinhar/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 28/12/2026 (Playwright): pesquisa-cozinhar-candidatos.json (30 aprovados pela A.G.; as 4 reservas ficam fora).
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-quem-gosta-de-cozinhar', HOJE = '2026-12-28', KW = 'presente para quem gosta de cozinhar', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-cozinhar-candidatos.json').map(x => [x.asin, x])), TX = require('./textos-cozinhar.js');
// lojas.ml e lojas.shopee por ASIN, quando a pesquisa existir
const le = l => fs.existsSync(path.join(__dirname, `pesquisa-cozinhar-${l}.js`)) ? require(`./pesquisa-cozinhar-${l}.js`) : null, ML = le('ml'), SH = le('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B00KQV7E0C|faca-do-chef-tramontina-century|Faca do chef Tramontina Century|Facas,Cozinha|Serve para quase tudo;Desenho clássico|Pede lavagem à mão com cuidado|Faca do chef Tramontina Century com cabo preto, presente para quem gosta de cozinhar
B00006JSUA|frigideira-de-ferro-fundido-lodge|Frigideira de ferro fundido Lodge|Panelas,Churrasco|Doura de verdade;Vai do fogão ao forno|É pesada e pede óleo depois de lavar|Frigideira de ferro fundido Lodge preta com alça
8592754143|livro-sal-gordura-acido-calor|Livro Sal, gordura, ácido, calor|Livros,Iniciante|Ensina a pensar além da receita;Ilustrado|Não é um livro só de receitas|Capa do livro Sal, gordura, ácido, calor, de Samin Nosrat
B00SX7LT84|maquina-de-macarrao-marcato-atlas|Máquina de macarrão Marcato Atlas 150|Massas,Presente especial|Massa fresca em casa;Tradicional italiana|É o presente mais caro da lista|Máquina de macarrão manual Marcato Atlas 150 em inox
B07QNZGP3X|pilao-de-marmore-wolff|Pilão de mármore Wolff|Temperos,Lembrancinha|Bonito na bancada;Ótimo para pesto|Pesado para levar na bolsa|Pilão de mármore cinza Wolff com socador
B07GS3MLJX|jogo-de-churrasco-tramontina|Jogo de churrasco Tramontina|Churrasco,Lembrancinha|Essencial da churrasqueira;Cabo de madeira|Kit enxuto, sem muitas peças|Jogo de churrasco Tramontina com faca, garfo e pegador de cabo de madeira
B0FDK26ZPV|tabua-de-frios-magnetica-lumai|Tábua de frios magnética Lumai|Servir,Receber|Muda de formato;Vem com talheres|Ocupa espaço quando aberta|Tábua de frios magnética Lumai montada com queijos, frios e frutas
B0821SHKZV|tabua-de-teca-stolf|Tábua de teca Stolf|Tábuas,Churrasco|Bonita para servir;Com canaleta|Madeira pede óleo de vez em quando|Tábua de corte Stolf em madeira teca
B08HC27ZCM|kit-de-pao-de-fermentacao-natural-kook|Kit de pão de fermentação natural Kook|Pães,Iniciante|Completo para começar;Cestos bonitos|Vem de fora e demora mais|Kit Kook para pão de fermentação natural com cestos banneton e raspadores
B0916KFMN7|cacarola-de-ferro-fundido-santana|Caçarola de ferro fundido Santana|Panelas,Fogo baixo|Ótima para cozidos;Vai à mesa|Pesada, principalmente cheia|Caçarola de ferro fundido Santana preta com tampa
8527902958|livro-todas-as-tecnicas-culinarias|Livro Todas as técnicas culinárias|Livros,Técnica|Passo a passo com fotos;Serve para consulta|Livro grande, para ler em casa|Capa do livro Todas as técnicas culinárias, da Le Cordon Bleu
B09NLTWL9R|balanca-de-cozinha-arboleaf|Balança de cozinha arboleaf|Gadgets,Pães|Recarrega no cabo;Fácil de ler|O aplicativo é um extra|Balança de cozinha digital arboleaf branca ao lado do celular
B0H51Y3BK2|avental-de-lona-com-detalhes-em-couro|Avental de lona com detalhes em couro|Avental,Lembrancinha|Visual de chef;Tem bolsos|O detalhe é de couro sintético|Avental preto de lona com alças ajustáveis, presente para quem gosta de cozinhar
B07YQ6LY2S|kit-hario-v60-cafe-coado|Kit Hario V60 para café coado|Café,Bebidas|Café limpo e perfumado;Bom para iniciar no ritual|Os grãos são à parte|Kit Hario V60 com suporte, jarra de vidro e filtros
B0CJFSPNLY|faca-santoku-tramontina-sublime|Faca santoku Tramontina Sublime|Facas,Legumes|Leve e precisa;Desenho elegante|Não serve para cortar ossos|Faca santoku Tramontina Sublime em inox
B076MBZJ7Q|paellera-tramontina|Paellera Tramontina|Panelas,Receber|Serve a turma toda;Fácil de levar à mesa|Precisa de um fogão com espaço|Paellera Tramontina grafite com duas alças
8539611090|livro-pao-nosso|Livro Pão nosso|Livros,Pães|Linguagem próxima;Bom par para o kit de pão|Só sobre pães e fermento natural|Capa do livro Pão nosso, de receitas com fermento natural
B084CQ33GN|pedra-para-pizza-electrolux|Pedra para pizza Electrolux|Pizza,Forno|Borda mais crocante;Vai à mesa|Precisa esfriar antes de lavar|Pedra para pizza Electrolux de pedra-sabão com alças douradas
B085NSXPG4|termometro-thermopro-tp17h|Termômetro ThermoPro com 4 sondas|Churrasco,Gadgets|Acompanha o ponto da carne;Alarme|Os fios pedem cuidado perto do fogo|Termômetro de churrasco ThermoPro com quatro sondas
B0FYYS4JCD|kit-de-bowls-porto-brasil|Kit de bowls Porto Brasil|Servir,Louça|Prato de cara nova;Vai ao forno|São quatro peças, para mesa pequena|Quatro bowls de cerâmica Porto Brasil em cores diferentes
B08746TZ2V|mixer-philips-walita|Mixer Philips Walita 4 em 1|Gadgets,Molhos|Bate direto na panela;Vários acessórios|Tem voltagem, confira antes|Mixer Philips Walita preto e inox
B0BYK577KX|kit-para-fazer-sushi|Kit para fazer sushi|Japonesa,Casal|Tudo em uma caixa;Vira programa|O peixe e o arroz são à parte|Kit completo para fazer sushi com esteiras, moldes e faca
B07G4JNNDG|chapa-de-ferro-fundido-santana|Chapa de ferro fundido Santana|Churrasco,Lanches|Ótima para smash;Alças de madeira|Pede secagem caprichada|Chapa de ferro fundido Santana com alças de madeira
8578277155|livro-cozinha-italiana-classica|Livro Fundamentos da cozinha italiana|Livros,Massas|Referência para massas e molhos;Explica com calma|Sem o foco em fotos|Capa do livro Fundamentos da cozinha italiana clássica, de Marcella Hazan
B0F2426MJ1|pedra-de-amolar-facas|Kit de pedra de amolar|Facas,Cuidado|Devolve o corte;Base firme|Pede treino no começo|Kit de pedra de amolar facas com base de bambu e guia de ângulo
B0CC3P7XZN|macarico-culinario-nautika|Maçarico culinário Nautika|Sobremesa,Lembrancinha|Acende no botão;Dá show à mesa|O cartucho de gás é à parte|Maçarico culinário Nautika preto
B08FRSYWD3|travessa-de-porcelana-germer|Travessa de porcelana Germer|Servir,Forno|Do forno à mesa;Cor delicada|Porcelana pode quebrar se cair|Travessa de porcelana Germer verde
B0B98TSH56|wok-de-ferro-fundido|Wok de ferro fundido|Panelas,Asiática|Ótimo para salteados;Alça de apoio|Vem de fora e demora mais|Wok de ferro fundido preto com cabo de madeira
B0F8JLTL76|moedores-de-sal-e-pimenta|Moedores de sal e pimenta em madeira|Temperos,Lembrancinha|Par bonito;Moagem regulável|O tempero é à parte|Par de moedores de sal e pimenta em madeira
B0G4WZRQ24|kit-coqueteleira-para-caipirinha|Kit coqueteleira para caipirinha|Drinks,Receber|Vem com suporte;Serve para drinks sem álcool|Ocupa um cantinho na bancada|Kit coqueteleira de inox com acessórios em suporte de bambu`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  'B0H51Y3BK2 B07QNZGP3X B07GS3MLJX 8539611090 B0CC3P7XZN B07G4JNNDG B07YQ6LY2S B0F8JLTL76 B0FDK26ZPV B0F2426MJ1 8527902958 B08FRSYWD3 B0G4WZRQ24',
  'B00KQV7E0C B0916KFMN7 8592754143 B084CQ33GN B0FYYS4JCD B085NSXPG4 B0821SHKZV 8578277155 B09NLTWL9R B076MBZJ7Q B0CJFSPNLY',
  'B00006JSUA B08HC27ZCM B08746TZ2V B0BYK577KX B0B98TSH56 B00SX7LT84',
].map(g => g.split(' '));
const preco = a => +F[a].preco.replace(/[^0-9,]/g, '').replace(',', '.');
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a] || F[a].reserva) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 150, p <= 150 || p > 250, p <= 250][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Presente para quem gosta de cozinhar: 30 ideias certeiras

Tem gente que entra na cozinha para relaxar. Liga uma música, separa os ingredientes, prova o molho, ajusta o sal e só sai de lá quando a casa inteira está perguntando se já pode comer. Se você convive com alguém assim, escolher um presente fica divertido, porque você ganha o direito de provar o resultado.

Só que existe um cuidado. Quem cozinha por prazer não quer receber algo com cara de obrigação doméstica. Pano de prato e pote plástico até são úteis, mas não emocionam ninguém.

Um bom presente para cozinheiro, amador ou dedicado, costuma ter uma destas qualidades: melhora um preparo que a pessoa já faz, abre a porta para algo que ela quer aprender ou deixa a mesa mais bonita na hora de servir. Pode ser uma faca que corta de verdade, uma panela de ferro, um livro que explica o porquê das coisas ou uma máquina de macarrão para o domingo.

Reunimos 30 ideias para homem e mulher, do iniciante ao apaixonado, a partir de cerca de R$ 40. Tem para quem ama churrasco, para quem anda fazendo pão, para quem coleciona temperos e para quem adora receber os amigos em volta da mesa.

Antes de escolher, vale observar duas coisas. O que a pessoa costuma preparar quando quer agradar alguém? E do que ela reclama enquanto cozinha? A faca cega, a panela que gruda e a balança que falta costumam aparecer no meio da conversa.

Se não der para descobrir, aposte no que serve em qualquer cozinha: um bom avental, um par de moedores, um livro de técnicas ou uma tábua bonita. Nenhum depende de um prato específico.

As sugestões estão separadas por faixa de preço. Se estiver com pressa, pule para a parte dos tipos de cozinheiro, mais abaixo, e escolha pelo jeito da pessoa.

## Como escolhemos estes presentes de cozinha

Pensamos em cada momento de quem gosta de fogão: preparar, cozinhar, servir e aprender. Só entrou o que ajuda em alguma dessas horas e ainda tem cara de presente. Ingrediente e item de mercado ficaram de fora.

Também demos preferência a produtos bem avaliados por quem comprou e a marcas conhecidas, e misturamos estilos para não virar uma lista só de panela. Quando algo pede atenção, como a voltagem, o gás ou o cuidado com o ferro, avisamos no texto.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente para quem gosta de cozinhar até R$ 150

Aqui estão as lembrancinhas e os presentes em conta. Funcionam para amigo secreto, aniversário de colega e para agradar quem sempre convida para jantar.

${G[0].map(bloco).join('\n')}
## Presentes de cozinha de R$ 150 a R$ 250

Nesta faixa entram as facas, os livros maiores e as peças que vão para a mesa e ficam por muitos anos.

${G[1].map(bloco).join('\n')}
## Presente especial para quem ama cozinhar, acima de R$ 250

Para um aniversário redondo, um casamento, uma data de casal ou aquele presente dividido entre a família.

${G[2].map(bloco).join('\n')}
## Qual Presente Combina com Cada Tipo de Cozinheiro?

Ainda em dúvida? Pense no que a pessoa mais gosta de preparar.

### Quem manda na churrasqueira

Fogo, brasa e carne no ponto. Para essa pessoa:

${lista(['B07GS3MLJX', 'B085NSXPG4', 'B07G4JNNDG', 'B0821SHKZV', 'B00006JSUA', 'B0H51Y3BK2'])}

### Quem anda fazendo pão, pizza e massa

Farinha no nariz e muito orgulho do resultado:

${lista(['B08HC27ZCM', '8539611090', 'B00SX7LT84', 'B084CQ33GN', 'B09NLTWL9R', '8578277155'])}

### Quem está começando agora

A curiosidade já existe, falta um empurrão gostoso:

${lista(['8592754143', '8527902958', 'B00KQV7E0C', 'B0F8JLTL76', 'B08746TZ2V'])}

### Quem adora receber os amigos

Para essa pessoa, cozinhar é desculpa para juntar gente:

${lista(['B076MBZJ7Q', 'B0FDK26ZPV', 'B0FYYS4JCD', 'B08FRSYWD3', 'B0G4WZRQ24', 'B07YQ6LY2S'])}

### Quem gosta de testar receitas de outros países

Cada jantar é uma pequena viagem:

${lista(['B0BYK577KX', 'B0B98TSH56', 'B0CC3P7XZN', 'B07QNZGP3X', 'B0916KFMN7'])}

## Vale a Pena Dar Utensílio de Cozinha de Presente?

Vale quando a pessoa cozinha por gosto. Nesse caso, um utensílio bom é como o instrumento de um músico: ela usa, cuida e lembra de quem deu.

O cuidado é com a intenção. Para quem cozinha só porque precisa, uma panela pode soar como tarefa. Aí é melhor escolher outra coisa, ou algo que venha com programa junto, como o kit de sushi feito a dois. E se a cozinha for pequena, prefira peças que se guardam fácil, como a faca, o livro ou os moedores.

## Como Embrulhar um Presente para Cozinheiro

Troque o papel de presente por um pano bonito de algodão e amarre com barbante. Um ramo de alecrim preso no nó perfuma e já anuncia o assunto.

Outra ideia é usar o próprio presente como embalagem: a caçarola, a travessa ou o bowl guardam mimos menores, como um pacote de tempero. Junte uma receita escrita à mão. Custa nada e é o que mais emociona.

## Perguntas Frequentes

### O que dar de presente para quem gosta de cozinhar?

Faca do chef, panela de ferro fundido, tábua de madeira, livro de técnicas, avental e termômetro de carne agradam a maioria. O ideal é escolher pelo tipo de prato que a pessoa mais prepara.

### Qual presente dar para um homem que gosta de cozinhar?

A faca do chef, o jogo de churrasco, a frigideira de ferro, o termômetro e o livro Sal, gordura, ácido, calor são escolhas certeiras. Vale observar se ele é mais de brasa ou de fogão.

### O que dar para uma mulher que ama cozinhar?

A máquina de macarrão, o kit de pão, o pilão de mármore, os bowls de cerâmica e a faca santoku funcionam muito bem. Siga o gosto dela pelos preparos, e não um papel esperado em casa.

### Qual lembrancinha barata dar para quem gosta de cozinhar?

O maçarico culinário, o avental, os moedores de sal e pimenta, o pilão e o jogo de churrasco custam até cerca de R$ 100.

### O que dar para quem está começando a cozinhar?

Uma boa faca, um livro que explica o básico e um par de moedores já mudam a rotina. Deixe os equipamentos grandes para quando a pessoa descobrir do que mais gosta.

### Qual presente para quem gosta de cozinhar e receber amigos?

Paellera, tábua de frios, travessa de porcelana, bowls para servir e kit de coqueteleira deixam o encontro mais gostoso.

### Panela de ferro é um bom presente?

É, principalmente para quem gosta de cozidos e de carne dourada. Ela dura muitos anos, mas é pesada e precisa ser bem seca depois de lavar. Avise isso no cartão.

## Um Presente que Volta em Forma de Jantar

O melhor presente para cozinheiro não precisa ser o mais caro. Ele aparece na bancada, ajuda no preparo e rende convite para sentar à mesa. Escolha com carinho e peça a primeira receita.

Se quiser mais inspiração, veja as ideias de presente para casa, para quem está montando o cantinho, e de presentes para quem gosta de cerveja. Temos também a lista de chocolate para presentear e, para gastar pouco, a de presente barato.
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
// capa indicada pela A.G. (Magnific 3962550), recortada em 3:2 com extras/capa.js
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mulher sorrindo enquanto cozinha, ideias de presente para quem gosta de cozinhar', largura: 1400, altura: 933, credito: 'Magnific' };
const temCapa = fs.existsSync(path.join(raiz, capa.src));
const post = {
  slug: SLUG, status: temCapa && ML && SH ? 'agendado' : 'rascunho', data: '2027-01-15', publicar: '2027-01-15T07:00:00-03:00',
  titulo: 'Presente para quem gosta de cozinhar: 30 ideias certeiras',
  titleTagCompleto: 'Presente para quem gosta de cozinhar: 30 ideias certeiras',
  desc: 'Procurando presente para quem gosta de cozinhar? Veja 30 ideias para homem e mulher: facas, panelas de ferro, livros, massa, pão e churrasco.',
  palavraChave: KW,
  categorias: ['interesse'], cat: 'Interesse', trilha: 'interesse', trilhaAtual: 'Cozinha', cor: 'pessego', pre: 'cozinhar-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente para quem gosta de cozinhar, para homem e mulher'], ['3 faixas de preço', 'até R$ 150, de R$ 150 a R$ 250 e acima de R$ 250'], ML && SH ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 28/12/2026']],
  pouco: [[idx('B00KQV7E0C') - 1, 'Melhor no geral', 'Uma faca boa melhora qualquer receita.'], [idx('B0F8JLTL76') - 1, 'Melhor custo', 'Bonito e útil por pouco mais de R$ 50.'], [idx('B00SX7LT84') - 1, 'Presente especial', 'Massa fresca feita em casa, na manivela.']],
  posNemTodo: null,
  marcas: ['você ganha o direito de provar o resultado', 'Junte uma receita escrita à mão'],
  links: [['presente para casa', 'presente-para-casa.html'], ['presentes para quem gosta de cerveja', 'presentes-para-quem-gosta-de-cerveja.html'], ['chocolate para presentear', 'chocolate-para-presentear.html'], ['presente barato', 'presente-barato.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'cozinhar'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'cozinhar-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => {
  for (const t of T) {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) continue;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
