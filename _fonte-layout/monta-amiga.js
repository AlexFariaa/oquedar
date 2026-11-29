// Monta conteudo/posts/presente-de-natal-para-amiga/post.json (rodar uma vez). pouco: índice começa em 0.
// Dados: amiga-lista.js (foto), pesquisa-amiga-amazon.js, pesquisa-amiga-ml.js, pesquisa-amiga-shopee.js, amiga-capa.json. Ordem = 1 a 20 (por preço).
const fs = require('fs'), path = require('path');
const LISTA = require('./amiga-lista.js'), AMZ = require('./pesquisa-amiga-amazon.js'), ML = require('./pesquisa-amiga-ml.js'), SH = require('./pesquisa-amiga-shopee.js');
const HOJE = AMZ.data, SLUG = 'presente-de-natal-para-amiga';
// n -> [nome (igual ao H3), tags, prós, contras, alt]
const T = {
  1: ['Kit Glosslicious Fran by Franciny Ehlke', ['Maquiagem', 'Beleza'], ['Trio de glosses', 'Caixa com alça'], ['Só três tons'], 'Kit Glosslicious Fran by Franciny Ehlke com três glosses labiais de alto brilho em caixa com alça'],
  2: ['Planner Meu plano perfeito sem data', ['Papelaria', 'Organização'], ['Não datado', 'Abas mensais e adesivos'], ['Exige hábito de planejar'], 'Planner Meu plano perfeito sem data com capa luxo marrom e espiral, presente de Natal para amiga organizada'],
  3: ['Maleta porta-joias Elegance com veludo', ['Acessórios', 'Organização'], ['Dupla camada', 'Interior em veludo'], ['Pouco espaço para colares longos'], 'Maleta porta-joias Elegance de dupla camada com interior em veludo, tranca e compartimentos para anéis e brincos'],
  4: ['Kit aromatizador elétrico Via Aroma', ['Casa', 'Aromas'], ['Acompanha duas essências', 'Para até 30 m²'], ['Depende de tomada'], 'Kit Via Aroma com aromatizador elétrico e dois frascos de essência'],
  5: ['Jogo de 6 taças para gin tônica Nadir 600 ml', ['Casa', 'Drinks'], ['Seis taças', '600 ml cada'], ['Presente para adultas'], 'Jogo de 6 taças de vidro Nadir Figueiredo para gin tônica, de 600 ml cada'],
  6: ['Océane nécessaire Rosê Puffer', ['Beleza', 'Viagem'], ['Tecido acolchoado', 'Estrutura flexível'], ['Sem estrutura rígida'], 'Nécessaire Océane Rosê Puffer acolchoada, no estilo jaqueta puffer'],
  7: ['Granado colônia Terrapeutics Cardamomo e Gengibre', ['Perfumaria', 'Autocuidado'], ['Frasco de 230 ml', '92% de origem natural'], ['Fragrância bem marcante'], 'Colônia Granado Terrapeutics Cardamomo e Gengibre de 230 ml em spray, ao lado da caixa'],
  8: ['Kit É assim que acaba + É assim que começa', ['Leitura', 'Romance'], ['Dois livros juntos', 'História e continuação'], ['Só para quem gosta de romance'], 'Livros É assim que acaba e É assim que começa, de Colleen Hoover, lado a lado'],
  9: ['Jogo de cartas Decisões de Merda', ['Jogos', 'Diversão'], ['De 5 a 30 jogadores', '112 cartas'], ['Só para adultos'], 'Caixa do jogo de cartas Decisões de Merda, da Buró, para 5 a 30 jogadores'],
  10: ['Bolsa transversal de couro Mariart 199', ['Bolsa', 'Couro'], ['Couro legítimo', 'Fechamento com zíper'], ['Cabe só o essencial'], 'Bolsa transversal pequena de couro legítimo Mariart 199, com zíper e alça longa'],
  11: ['Kit Ruby Skin Ruby Rose', ['Skincare', 'Autocuidado'], ['Nove itens', 'Esponja e faixa de cabelo'], ['Rotina com muitos passos'], 'Kit Ruby Skin Ruby Rose com produtos de skincare, esponja facial e faixa de cabelo'],
  12: ['Stanley copo Quencher 887 ml', ['Térmico', 'Rotina'], ['Gelado por até 9 horas', 'Tampa de 3 posições'], ['Grande para levar na bolsa'], 'Copo térmico Stanley Quencher de 887 ml Rose Quartz com alça e canudo'],
  13: ['Escova secadora GA.MA Italy Eleganza Plus', ['Cabelo', 'Beleza'], ['1.300 W, bivolt', 'Duas temperaturas e ponta fria'], ['Precisa de tomada'], 'Escova secadora GA.MA Italy Eleganza Plus de 1.300 W com cerdas mistas'],
  14: ['Presente Natura Tododia Algodão', ['Autocuidado', 'Banho'], ['Oito peças', 'Sacola de presente inclusa'], ['Uma única fragrância'], 'Presente Natura Tododia Algodão com body splash, creme, sabonetes e sacola de presente'],
  15: ["Creme para as mãos L'Occitane Karité 150 ml", ['Autocuidado', 'Mãos'], ['Manteiga de karité', 'Rápida absorção'], ['Preço alto pelo tamanho'], "Creme para as mãos L'Occitane com manteiga de karité, bisnaga de 150 ml"],
  16: ['Kit de manicure Familife 11 em 1', ['Unhas', 'Cuidados'], ['11 ferramentas de inox', 'Estojo organizado'], ['Mais caro que kits simples'], 'Kit de manicure Familife 11 em 1 com ferramentas de aço inox em estojo aberto'],
  17: ['Kit de viagem SKIN1004 Centella', ['Skincare', 'Viagem'], ['Miniaturas', 'Sem perfume'], ['Miniaturas acabam rápido'], 'Kit de viagem SKIN1004 Centella Madagascar com miniaturas de skincare coreano'],
  18: ['JBL Go 4', ['Música', 'Tecnologia'], ['Resistência IP67', 'Pareia com outra Go 4'], ['Bateria de até 7 horas'], 'Caixa de som Bluetooth JBL Go 4 branca, compacta e resistente à água'],
  19: ['Cesta de spa Body & Earth lavanda', ['Spa', 'Banho'], ['Quatro produtos', 'Embalagem de presente'], ['Só aroma de lavanda'], 'Cesta de spa Body & Earth lavanda com gel e espuma de banho, sais e sabonete, presente de Natal para amiga'],
  20: ['Kit Wella cronograma capilar Fios Perfeitos', ['Cabelo', 'Tratamento'], ['Três máscaras de 150 ml', 'Três linhas Wella'], ['Só para quem faz cronograma'], 'Kit Wella cronograma capilar com máscaras Fusion, Invigo Nutri-Enrich e Oil Reflections'],
};
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = Object.keys(T).map(Number).map((n, i) => {
  const [nome, perfil, pros, contras, alt] = T[n], [asin, slugFoto] = LISTA[n], [preco, nota, av] = AMZ.a[asin];
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${asin}?tag=oquedar09-20`, nota, avaliacoes: av, preco, verificado: HOJE } };
  // ML: nota só com 20+ avaliações; Shopee não mostra nota no portal de afiliados
  const m = ML[n], s = SH[n];
  if (m) { lojas.ml = { url: m[1], preco: m[0], verificado: HOJE }; if (m[3] >= 20) Object.assign(lojas.ml, { nota: m[2], avaliacoes: m[3] }); }
  if (s) lojas.shopee = { url: s[1], preco: s[0], verificado: HOJE };
  return { nome, img: `imagens/posts/${SLUG}/${slugFoto}.webp`, alt, cheia: false, cor: CORES[i % 3], perfil, pros, contras, lojas };
});
const capa = JSON.parse(fs.readFileSync(path.join(__dirname, 'amiga-capa.json'), 'utf8'));
const post = {
  slug: SLUG, status: 'agendado', data: '2026-11-30', publicar: '2026-11-30T07:00:00-03:00',
  titulo: 'Presente de Natal para amiga: 20 ideias para surpreender',
  titleTagCompleto: 'Presente de Natal para amiga: 20 ideias até R$ 300',
  desc: 'Presente de Natal para amiga: 20 ideias de beleza, autocuidado, leitura e acessórios até R$ 300, com dicas para amiga secreta.',
  palavraChave: 'presente de Natal para amiga',
  categorias: ['ocasiao', 'relacionamento'], cat: 'Ocasião', trilha: 'ocasiao', trilhaAtual: 'Natal', cor: 'rosa', pre: 'na-',
  capa, cartao: capa,
  fatos: [['20 ideias', 'de presente de Natal para amiga'], ['3 faixas de preço', 'até R$ 100, até R$ 200 e até R$ 300'], ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee']],
  pouco: [[11, 'Melhor no geral', 'Copo térmico para acompanhar a rotina nos dias quentes.'], [0, 'Melhor custo', 'Três glosses de alto brilho em caixa pronta para presente.'], [8, 'Mais criativo', 'Para animar encontros entre amigas adultas.']],
  posNemTodo: null,
  marcas: ['Um presente não precisa ser grandioso para demonstrar carinho', 'o importante é escolher algo que tenha a ver com a personalidade dela'],
  links: [['ideias de presente para amigo secreto criativo', 'presente-para-amigo-secreto-criativo.html'], ['chocolate para presentear', 'chocolate-para-presentear.html'], ['sugestão de presente de Natal', 'sugestao-de-presente-de-natal.html'], ['presentes por relacionamento', 'categoria-relacionamento.html']],
  produtos,
};
const dir = path.join(__dirname, '..', 'conteudo', 'posts', SLUG); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length, 'produtos; lojas:', produtos.map(p => Object.keys(p.lojas).length).join(','));
