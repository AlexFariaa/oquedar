// Monta conteudo/posts/presente-para-chefe/post.json (rodar uma vez). índice de "pouco" = n - 1.
// Dados: chefe-lista.js (foto), pesquisa-chefe-amazon.js, chefe-capa.json. Ordem = 1 a 29 (por faixa e preço). Só Amazon por enquanto: ML e Shopee entram em pesquisa-chefe-ml.js / -shopee.js se existirem.
const fs = require('fs'), path = require('path');
const LISTA = require('./chefe-lista.js'), AMZ = require('./pesquisa-chefe-amazon.js');
const opt = f => { try { return require(f); } catch (e) { return {}; } };
const ML = opt('./pesquisa-chefe-ml.js'), SH = opt('./pesquisa-chefe-shopee.js');
const HOJE = AMZ.data, SLUG = 'presente-para-chefe';
// n -> [nome (igual ao H3), tags, prós, contras, alt]
const T = {
  1: ['Livro As 21 irrefutáveis leis da liderança, de John C. Maxwell', ['Livro', 'Liderança'], ['Tema de liderança', 'Autor conhecido na área'], ['Serve a quem gosta de ler sobre carreira'], 'Livro As 21 irrefutáveis leis da liderança, de John C. Maxwell, capa vinho com foto de um grupo de pessoas'],
  2: ['Organizador de mesa Acrimet com 6 divisórias', ['Organização', 'Escritório'], ['Seis divisórias', 'Design inclinado'], ['Item simples, de uso discreto'], 'Organizador de mesa Acrimet preto com 6 divisórias, com canetas, tesoura e clipes'],
  3: ['Suporte para notebook com cooler duplo', ['Notebook', 'Tecnologia'], ['Dois microventiladores', 'Porta USB adicional'], ['Funciona melhor com notebook de tamanho compatível'], 'Suporte para notebook com cooler duplo e luz azul, ajustável, em estação de trabalho'],
  4: ['Desk pad de couro ecológico 90 x 40 cm com porta-copos', ['Escritório', 'Mesa'], ['Resistente à água', 'Acompanha porta-copos'], ['Couro ecológico, não legítimo'], 'Desk pad marrom de couro ecológico 90 x 40 cm com porta-copos, para mesa de escritório'],
  5: ['Agenda 2027 planner executiva semanal', ['Agenda', 'Planejamento'], ['Visão semanal', 'Capa dura laminada'], ['Vale só para 2027'], 'Agenda 2027 planner executiva semanal azul, com capa dura e encadernação wire-o'],
  6: ['Carteira slim de couro legítimo Couro50', ['Carteira', 'Couro'], ['Couro legítimo', 'Formato slim'], ['Depende do estilo de quem vai receber'], 'Carteira slim de couro legítimo marrom Couro50, aberta, com divisórias para cartões'],
  7: ['Apoio ergonômico para pés Souza & Cia', ['Ergonomia', 'Escritório'], ['MDF natural', 'Superfície antiderrapante'], ['Ocupa espaço embaixo da mesa'], 'Apoio ergonômico para pés Souza & Cia em MDF natural, antiderrapante, para usar sob a mesa'],
  8: ['Jogo de xadrez 3 em 1 magnético com damas e gamão', ['Jogos', 'Lazer'], ['Três jogos em um estojo', 'Peças magnéticas'], ['Presente para quem gosta de jogos de tabuleiro'], 'Jogo de xadrez 3 em 1 magnético com damas e gamão, tabuleiro dobrável de madeira, em partida entre amigos'],
  9: ['Azeite Herdade do Esporão Selecção 500 ml', ['Azeite', 'Gastronomia'], ['Extra virgem', 'Extração a frio'], ['Produto de consumo, não fica de lembrança'], 'Azeite de oliva extra virgem Herdade do Esporão Selecção 500 ml, garrafa escura'],
  10: ['Moedor de café manual Mimo Style retrô', ['Café', 'Cozinha'], ['Mós que não aquecem os grãos', 'Estrutura de madeira'], ['Moagem manual, com manivela'], 'Moedor de café manual Mimo Style retrô de madeira com manivela e gaveta de cobre'],
  11: ['Copo térmico Stanley Stacking 2.0 473 ml', ['Copo térmico', 'Escritório'], ['Isolamento a vácuo', 'Empilhável'], ['Sem alça nem tampa com canudo'], 'Copo térmico Stanley Stacking 2.0 de 473 ml preto, de aço inox, empilhável'],
  12: ['Baralho Copag Class Elite estojo duplo', ['Baralho', 'Lazer'], ['Estojo duplo', 'Naipe grande'], ['Serve a quem joga cartas'], 'Baralho Copag Class Elite com estojo duplo preto e dourado, naipe grande'],
  13: ['Luminária de mesa LED QBuen', ['Iluminação', 'Escritório'], ['Cinco cores de luz', 'Haste ajustável em 360°'], ['Pede espaço na mesa para prender a haste'], 'Luminária de mesa LED QBuen com barra de luz dupla sobre mesa de trabalho com monitores'],
  14: ['Hub USB-C UGREEN Revodok 5 em 1', ['Tecnologia', 'Notebook'], ['HDMI 4K', 'Entrega de energia de 100 W'], ['Exige notebook com porta USB-C compatível'], 'Hub USB-C UGREEN Revodok 5 em 1 cinza, com HDMI 4K e portas USB'],
  15: ['Chaleira elétrica Oster inox 2 L', ['Chaleira', 'Cozinha'], ['Capacidade de 2 litros', 'Aço inox'], ['Versão de 127 V, é preciso conferir a tomada'], 'Chaleira elétrica Oster em aço inox, com capacidade de 2 litros'],
  16: ['Kit com 4 cafés especiais em grãos Coffee Mais', ['Café especial', 'Gastronomia'], ['Quatro variedades', 'Pacotes de 250 g'], ['Pede moedor para quem não tem'], 'Kit com 4 pacotes de café especial em grãos Coffee Mais, de 250 g cada'],
  17: ['Garrafa térmica Stanley AeroLight Transit', ['Garrafa térmica', 'Mobilidade'], ['Mais leve que garrafas de inox comuns', 'Tampa à prova de vazamentos'], ['Preço acima das garrafas comuns'], 'Garrafa térmica Stanley AeroLight Transit creme, de aço inox 18/8, com tampa de bloqueio'],
  18: ['Kit Hario V60 Craft para passar café', ['Café', 'Preparo manual'], ['Kit completo para café filtrado', 'Visual transparente'], ['Exige preparo manual do café'], 'Kit Hario V60 Craft para passar café, com suporte de filtro, jarra de vidro e filtros'],
  19: ['Power bank Basike 10000 mAh com cabos integrados', ['Tecnologia', 'Celular'], ['Cabos Lightning e USB-C integrados', '10000 mAh'], ['Rende de uma a duas recargas'], 'Power bank Basike 10000 mAh cinza com cabos Lightning e USB-C integrados'],
  20: ['Almofada lombar viscoelástica', ['Ergonomia', 'Conforto'], ['Material viscoelástico', 'Registro na Anvisa'], ['Exige conhecer o tipo de cadeira'], 'Almofada lombar viscoelástica azul-marinho na embalagem, para apoio na cadeira'],
  21: ['Cafeteira elétrica Electrolux inox com filtro permanente', ['Cafeteira', 'Café'], ['Filtro removível e lavável', 'Jarra de inox'], ['Jarra de 600 ml'], 'Cafeteira elétrica Electrolux em inox com filtro permanente e jarra térmica de 600 ml'],
  22: ['Umidificador de ar WAP Air Flow digital 3 em 1', ['Umidificador', 'Casa'], ['Umidifica, perfuma e ilumina', 'Até 23 horas de uso contínuo'], ['Usa essência, que nem todos apreciam'], 'Umidificador de ar WAP Air Flow digital 3 em 1 branco, com luz e reservatório para essência'],
  23: ['Caixa de som Philco Extreme 40 W', ['Caixa de som', 'Música'], ['Bluetooth 5.3', 'Potência de 40 W'], ['Modelo grande para uso portátil'], 'Caixa de som Bluetooth Philco Extreme 40 W preta, com luzes coloridas'],
  24: ['Webcam Full HD Intelbras 60 fps', ['Webcam', 'Home office'], ['Full HD a 60 fps', 'Microfone duplo com cancelamento de ruído'], ['Útil só para quem faz reuniões por vídeo'], 'Webcam Full HD Intelbras de 60 fps preta, com microfone duplo, sobre suporte de monitor'],
  25: ['Mochila Dell Pro EcoLoop para notebook', ['Mochila', 'Trabalho'], ['Cabe notebook de 14 a 16 polegadas', 'Capacidade de 23 L'], ['É preciso conferir o tamanho do notebook'], 'Mochila Dell Pro EcoLoop preta para notebook de 14 a 16 polegadas, com capacidade de 23 litros'],
  26: ['Mouse sem fio Logitech Trackball ERGO M575S', ['Mouse', 'Ergonomia'], ['Formato ergonômico', 'Cliques silenciosos'], ['O trackball exige adaptação'], 'Mouse sem fio Logitech Trackball ERGO M575S grafite, com bola de rolagem azul'],
  27: ['Caneta esferográfica Parker IM champanhe', ['Caneta', 'Escritório'], ['Corpo de metal', 'Acabamento champanhe'], ['Item de uso discreto'], 'Caneta esferográfica Parker IM champanhe, de corpo metálico, com estojo'],
  28: ['Fone Bluetooth JBL Tune 730BT over-ear', ['Fone', 'Música'], ['Até 76 horas de bateria', 'Dois microfones'], ['O formato over-ear não agrada a todos'], 'Fone de ouvido Bluetooth JBL Tune 730BT over-ear preto, com graves Pure Bass'],
  29: ['Cafeteira italiana Bialetti Moka 6 xícaras', ['Cafeteira italiana', 'Café'], ['Seis xícaras', 'Válvula autolimpante'], ['Preparo manual, no fogão'], 'Cafeteira italiana Bialetti Moka de alumínio, para 6 xícaras, em presente para chefe'],
};
const CORES = ['pessego', 'lavanda', 'rosa'];
const CHEIA = new Set([13]);
const produtos = Object.keys(T).map(Number).map((n, i) => {
  const [nome, perfil, pros, contras, alt] = T[n], [asin, slugFoto] = LISTA[n], [preco, nota, av] = AMZ.a[asin];
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${asin}?tag=oquedar09-20`, nota, avaliacoes: av, preco, verificado: HOJE } };
  const m = ML[n], s = SH[n];
  if (m) { lojas.ml = { url: m[1], preco: m[0], verificado: HOJE }; if (m[3] >= 20) Object.assign(lojas.ml, { nota: m[2], avaliacoes: m[3] }); }
  if (s) lojas.shopee = { url: s[1], preco: s[0], verificado: HOJE };
  return { nome, img: `imagens/posts/${SLUG}/${slugFoto}.webp`, alt, cheia: CHEIA.has(n), cor: CORES[i % 3], perfil, pros, contras, lojas };
});
const capa = { src: 'imagens/capa-presente-para-chefe.webp', alt: 'Colegas de trabalho entregando presentes e bolo de aniversário no escritório, ideia de presente para chefe', largura: 1400, altura: 933, credito: 'Magnific', autor: 'Magnific' };
fs.writeFileSync(path.join(__dirname, 'chefe-capa.json'), JSON.stringify(capa));
const lojasN = Math.max(...produtos.map(p => Object.keys(p.lojas).length));
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-04', publicar: '2026-12-04T07:00:00-03:00',
  titulo: 'Presente para chefe: 29 ideias para sair do óbvio',
  titleTagCompleto: 'Presente para chefe: 29 ideias até R$ 300',
  desc: 'Presente para chefe: 29 ideias de escritório, café e tecnologia de R$ 26 a R$ 280 para amigo secreto, fim de ano, aniversário ou despedida.',
  palavraChave: 'presente para chefe',
  categorias: ['profissao', 'ocasiao', 'preco'], cat: 'Profissão', trilha: 'profissao', trilhaAtual: 'Chefe', cor: 'lavanda', pre: 'chf-',
  capa, cartao: capa,
  fatos: [['29 ideias', 'de presente para chefe, homem ou mulher'], ['3 faixas de preço', 'até R$ 100, até R$ 200 e até R$ 300'], lojasN > 1 ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 30/11/2026']],
  pouco: [[14, 'Melhor no geral', 'Praticidade para quem trabalha com notebook.'], [2, 'Melhor custo', 'Organização para o expediente.'], [8, 'Mais criativo', 'Três jogos em um só estojo.']],
  posNemTodo: null,
  marcas: ['O importante é demonstrar consideração sem exagerar na intimidade', 'O segredo está em observar a rotina e escolher uma opção que tenha algum sentido para quem vai receber'],
  links: [['presentes para amigo secreto criativo', 'presente-para-amigo-secreto-criativo.html'], ['sugestão de presente de Natal por faixa de preço', 'sugestao-de-presente-de-natal.html'], ['presentes por profissão', 'categoria-profissao.html']],
  produtos,
};
const dir = path.join(__dirname, '..', 'conteudo', 'posts', SLUG); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length, 'produtos; lojas:', produtos.map(p => Object.keys(p.lojas).length).join(','));
