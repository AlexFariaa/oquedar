// Monta conteudo/posts/presente-para-professor/post.json (rodar uma vez). índice de "pouco" = n - 1.
// Dados: professor-lista.js (foto), pesquisa-professor-amazon.js. ML e Shopee entram em pesquisa-professor-ml.js / -shopee.js se existirem.
const fs = require('fs'), path = require('path');
const LISTA = require('./professor-lista.js'), AMZ = require('./pesquisa-professor-amazon.js');
const opt = f => { try { return require(f); } catch (e) { return {}; } };
const ML = opt('./pesquisa-professor-ml.js'), SH = opt('./pesquisa-professor-shopee.js');
const HOJE = AMZ.data, SLUG = 'presente-para-professor';
// n -> [tags, prós, contras, alt]
const T = {
  1: [['Autocuidado', 'Lembrança'], ['Oito unidades', 'Fragrâncias variadas'], ['Fragrância é gosto pessoal'], 'Caixa Phebo com 8 sabonetes coloridos, lembrança para professor'],
  2: [['Livro', 'Educação'], ['Autor reconhecido', 'Tema ligado à prática educativa'], ['Pode já estar na estante de quem ensina'], 'Livro Pedagogia da autonomia, de Paulo Freire, capa com retrato do autor'],
  3: [['Livro', 'Educação'], ['Edição revisada e ampliada', 'Fala do pensar e do afeto'], ['Depende do gosto por leitura'], 'Livro Ao professor, com carinho, de Rubem Alves, capa azul com pássaro amarelo'],
  4: [['Leitura', 'Papelaria'], ['Quatro marcadores', 'Arte de A Noite Estrelada'], ['Uso específico para leitores'], 'Kit Ler & Ser com 4 marcadores de página A Noite Estrelada, de Van Gogh, com tassel dourado'],
  5: [['Agenda', 'Organização'], ['352 páginas', 'Capa dura'], ['Vale só para 2027'], 'Agenda 2027 Entrepontos floral lilás, capa dura com wire-o'],
  6: [['Caderno', 'Papelaria'], ['Dez matérias', '160 folhas'], ['Volume maior para carregar'], 'Caderno Cícero Jardim de 10 matérias com estampa floral'],
  7: [['Café', 'Gastronomia'], ['Três variedades', '100% arábica'], ['Em grãos: precisa de moedor'], 'Kit Coffee Mais com 3 pacotes de café especial em grãos'],
  8: [['Caneta', 'Escritório'], ['Corpo em couro azul', 'Acompanha capa de veludo'], ['Escolha mais tradicional'], 'Caneta esferográfica Crown King em couro azul e metal'],
  9: [['Casa', 'Aromatizador'], ['Difusor bivolt', 'Três essências'], ['Fragrância é gosto pessoal'], 'Kit aromatizador elétrico Via Aroma de porcelana com 3 essências'],
  10: [['Caderno', 'Organização'], ['Folhas pautadas e pontilhadas', 'Quatro divisórias'], ['Menor que um caderno universitário'], 'Caderno argolado Cícero Office Duo A5 marrom'],
  11: [['Autocuidado', 'Relaxamento'], ['Três itens', 'Inclui escalda-pés'], ['Presente mais pessoal'], 'Kit spa para os pés Granado Pink com manteiga emoliente, esfoliante e sachê'],
  12: [['Professor', 'Planejamento'], ['Páginas mensais e semanais', 'Feito para planejar aulas'], ['Capa e título em inglês'], 'Teacher Planner 2027, agenda de professor com capa listrada e maçã'],
  13: [['Caneta', 'Personalizado'], ['Gravação de nome', 'Acompanha estojo'], ['Confira o nome antes de pedir'], 'Caneta Crown Treasure personalizada com nome, preta e dourada, com estojo, presente para professor'],
  14: [['Leitura', 'Acessórios'], ['Inclinação ajustável', 'Prendedores em aço inox'], ['Ocupa espaço na mesa'], 'Suporte para livro e tablet Marca Fácil em MDF escuro'],
  15: [['Bolsa', 'Trabalho'], ['Compartimento para laptop', 'Alça transversal'], ['Modelo mini: confira o tamanho'], 'Bolsa tote mini Gocase preta com alça transversal'],
  16: [['Notebook', 'Bolsa'], ['Alça de ombro e transversal', 'Vários tamanhos'], ['É preciso escolher o tamanho certo'], 'Maleta executiva feminina Barbara&Ba para notebook, marrom'],
  17: [['Garrafa térmica', 'Rotina'], ['Capacidade de 710 ml', 'Abre com uma mão'], ['Grande para bolsas pequenas'], 'Garrafa térmica Stanley Quick Flip 710 ml rosa claro'],
  18: [['Café', 'Gastronomia'], ['Café e prensa juntos', 'Prensa de 300 ml'], ['Prensa pequena, para poucas xícaras'], 'Kit café Baggio com 3 pacotes e prensa francesa'],
  19: [['Leitura', 'Organização'], ['Altura e inclinação ajustáveis', 'Base giratória'], ['Ocupa espaço na mesa'], 'Apoio para livros giratório 360 graus com altura ajustável'],
  20: [['Tecnologia', 'Leitura'], ['Tela antirreflexo', 'Bateria de até seis semanas'], ['É o item mais caro da lista'], 'Kindle 16 GB grafite, leitor digital, presente para professor dado pela turma'],
};
const CORES = ['pessego', 'lavanda', 'rosa'];
const CHEIA = new Set([4]);
const produtos = Object.keys(T).map(Number).map((n, i) => {
  const [perfil, pros, contras, alt] = T[n], [asin, slugFoto, nome] = LISTA[n], [preco, nota, av] = AMZ.a[asin];
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${asin}?tag=oquedar09-20`, nota, avaliacoes: av, preco, verificado: HOJE } };
  const m = ML[n], s = SH[n];
  if (m) { lojas.ml = { url: m[1], preco: m[0], verificado: ML.data || HOJE }; if (m[3] >= 20) Object.assign(lojas.ml, { nota: m[2], avaliacoes: m[3] }); }
  if (s) lojas.shopee = { url: s[1], preco: s[0], verificado: SH.data || HOJE };
  return { nome, img: `imagens/posts/${SLUG}/${slugFoto}.webp`, alt, cheia: CHEIA.has(n), cor: CORES[i % 3], perfil, pros, contras, lojas };
});
const capa = { src: 'imagens/capa-presente-para-professor.webp', alt: 'Professora sorrindo na sala de aula com flores e presente, ideia de presente para professor', largura: 1400, altura: 933, credito: 'Magnific', autor: 'stockking' };
const lojasN = Math.max(...produtos.map(p => Object.keys(p.lojas).length));
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-08', publicar: '2026-12-08T07:00:00-03:00',
  titulo: 'Presente para professor: o que dar para quem ensinou o ano todo',
  titleTagCompleto: 'Presente para professor: 20 ideias de fim de ano',
  desc: 'Presente para professor: veja o que dar no fim do ano, quanto gastar e 20 ideias úteis para agradecer a quem fez parte do aprendizado da turma.',
  palavraChave: 'presente para professor',
  categorias: ['profissao', 'ocasiao', 'preco'], cat: 'Profissão', trilha: 'profissao', trilhaAtual: 'Professor', cor: 'pessego', pre: 'prof-',
  capa, cartao: capa,
  fatos: [['20 ideias', 'de presente para professor e professora'], ['3 faixas de preço', 'até R$ 100, até R$ 200 e para a turma dividir'], lojasN > 1 ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 07/12/2026']],
  pouco: [[11, 'Melhor no geral', 'Ligado diretamente à rotina de quem ensina.'], [5, 'Melhor custo', 'Útil para anotações, planejamentos e organização.'], [3, 'Mais criativo', 'Lembrança delicada para quem gosta de ler.']],
  posNemTodo: null,
  marcas: ['Um bilhete assinado pela turma também deixa o gesto ainda mais significativo', 'é o carinho por trás do gesto que faz essa lembrança permanecer'],
  links: [['amigo secreto da escola', 'presente-para-amigo-secreto-criativo.html'], ['sugestão de presente de Natal por faixa de preço', 'sugestao-de-presente-de-natal.html'], ['presentes por profissão', 'categoria-profissao.html']],
  produtos,
};
const dir = path.join(__dirname, '..', 'conteudo', 'posts', SLUG);
fs.writeFileSync(path.join(dir, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length, 'produtos');
