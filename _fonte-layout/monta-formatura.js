// Monta conteudo/posts/presente-de-formatura/post.json (rodar uma vez). pouco: índice começa em 0.
// Dados: formatura-lista.js (foto), pesquisa-formatura-amazon.js, pesquisa-formatura-ml.js, pesquisa-formatura-shopee.js, formatura-capa.json. Ordem = 1 a 20 (por preço).
const fs = require('fs'), path = require('path');
const LISTA = require('./formatura-lista.js'), AMZ = require('./pesquisa-formatura-amazon.js'), ML = require('./pesquisa-formatura-ml.js'), SH = require('./pesquisa-formatura-shopee.js');
const HOJE = AMZ.data, SLUG = 'presente-de-formatura';
// n -> [nome (igual ao H3), tags, prós, contras, alt]
const T = {
  1: ['Moldura A4 com vidro para diploma', ['Lembrança', 'Decoração'], ['Tamanho A4 (21 x 30 cm)', 'Serve para diploma ou certificado'], ['Só no formato A4'], 'Moldura A4 preta com vidro para diploma, apoiada sobre um móvel de madeira, presente de formatura'],
  2: ['Livro Hábitos Atômicos, de James Clear', ['Leitura', 'Hábitos'], ['Best-seller do New York Times', 'Método para criar bons hábitos'], ['Livro de não ficção'], 'Capa do livro Hábitos Atômicos, de James Clear'],
  3: ['Livro O poder do hábito, de Charles Duhigg', ['Leitura', 'Comportamento'], ['Hábitos na vida e nos negócios', 'Escrito por um repórter'], ['Para quem gosta de não ficção'], 'Capa amarela do livro O poder do hábito, de Charles Duhigg'],
  4: ['Carteira feminina de couro Mariart 612', ['Acessórios', 'Couro'], ['Couro legítimo', 'Formato compacto'], ['Cabe só documentos e cartões'], 'Carteira feminina Mariart 612 de couro legítimo caramelo, compacta, com fecho de botão'],
  5: ['Carteira masculina de couro Couro50 620 com RFID', ['Acessórios', 'Couro'], ['Couro legítimo', 'Proteção RFID'], ['Visual tradicional'], 'Carteira masculina Couro50 620 de couro legítimo preto com proteção RFID, na mão'],
  6: ['Caneta Parker Jotter Originals', ['Papelaria', 'Escrita'], ['Mecanismo retrátil com clique', 'Corpo resistente a arranhões'], ['Para quem ainda escreve à mão'], 'Caneta esferográfica Parker Jotter Originals vermelha com clipe de aço'],
  7: ['Carteira porta-passaporte Brasile', ['Viagem', 'Couro'], ['Couro legítimo feito no Brasil', 'Cabem dois passaportes'], ['Uso só em viagens'], 'Carteira porta-passaporte Brasile de couro azul-marinho aberta, com passaporte e cartões'],
  8: ["Pasta carteiro para notebook Lenna's L022", ['Trabalho', 'Notebook'], ['Alça transversal', 'Comporta notebook'], ['Tamanho máximo do notebook não informado'], "Pasta carteiro Lenna's L022 preta para notebook, com alça transversal"],
  9: ['Carteira de couro Timberland Blix', ['Acessórios', 'Couro'], ['Couro italiano legítimo', 'Dois bolsos para notas'], ['Três dobras deixam mais volume'], 'Carteira masculina Timberland Blix de couro marrom em três dobras, com logo em relevo'],
  10: ['Agenda semanal Moleskine 2027', ['Organização', 'Papelaria'], ['Páginas de objetivos e viagem', 'Bolso interno e fecho elástico'], ['Só vale para 2027'], 'Agenda semanal Moleskine 2027 preta com fecho elástico e marcador de fita'],
  11: ['Mochila Dell EcoLoop para notebook', ['Trabalho', 'Estudos'], ['Notebook de até 16 polegadas', 'Tecido reciclado resistente à água'], ['Não cabe notebook maior que 16 polegadas'], 'Mochila Dell EcoLoop preta para notebook de até 16 polegadas, presente para formando'],
  12: ['Mala de bordo Swiss Move Tokio 10 kg', ['Viagem', 'Bagagem'], ['Rodas 360° removíveis', 'Cadeado com senha'], ['Só para bagagem de mão'], 'Mala de bordo Swiss Move Tokio preta de 10 kg, com rodas 360° e alça retrátil'],
  13: ['Fone JBL Tune 530BT', ['Tecnologia', 'Música'], ['Até 76 horas de bateria', 'Conecta em dois aparelhos'], ['Sem proteção contra água informada'], 'Fone de ouvido Bluetooth JBL Tune 530BT preto, dobrável'],
  14: ['Caixa de som soundcore Select 4 Go', ['Tecnologia', 'Música'], ['Até 20 horas de bateria', 'IP67 e flutua na água'], ['Som de 5 W, para ambientes pequenos'], 'Caixa de som Bluetooth soundcore Select 4 Go preta com alça'],
  15: ['Relógio Casio Vintage A158WA', ['Relógio', 'Acessórios'], ['Cronômetro', 'Alarme diário'], ['Visor digital não agrada a todos'], 'Relógio digital Casio Vintage A158WA prateado com pulseira de metal'],
  16: ['Relógio feminino Mondaine quadrado dourado', ['Relógio', 'Acessórios'], ['Analógico', 'Caixa quadrada'], ['Só na cor dourada'], 'Relógio feminino Mondaine dourado com caixa quadrada e pulseira de metal'],
  17: ['Power bank Anker 10.000 mAh', ['Tecnologia', 'Celular'], ['Cabo USB-C embutido', 'Potência de 30 W'], ['Cerca de duas cargas de celular'], 'Power bank Anker de 10.000 mAh e 30 W com cabo USB-C embutido'],
  18: ['Relógio Timex Weekender 38 mm', ['Relógio', 'Unissex'], ['Luz Indiglo', 'Pulseira de nylon'], ['Visual mais informal'], 'Relógio Timex Weekender 38 mm com mostrador claro e pulseira de nylon verde'],
  19: ['Caneta Cross Century Classic', ['Papelaria', 'Escrita'], ['Vem em caixa de presente', 'Garantia mecânica vitalícia'], ['Para quem aprecia canetas clássicas'], 'Caneta esferográfica Cross Century Classic cromada, presente de formatura'],
  20: ['Echo Dot com Alexa', ['Tecnologia', 'Casa conectada'], ['Música e timers por voz', 'Previsão do tempo'], ['Casa conectada exige aparelhos compatíveis'], 'Caixa de som inteligente Echo Dot com Alexa, preta, com luz azul na base'],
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
const capa = JSON.parse(fs.readFileSync(path.join(__dirname, 'formatura-capa.json'), 'utf8'));
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-01', publicar: '2026-12-01T07:00:00-03:00',
  titulo: 'Presente de formatura: 20 ideias para celebrar a conquista',
  titleTagCompleto: 'Presente de formatura: 20 ideias até R$ 300',
  desc: 'Presente de formatura: 20 ideias de livros, relógios, carteiras e tecnologia até R$ 300 para quem se forma no ensino médio ou na faculdade.',
  palavraChave: 'presente de formatura',
  categorias: ['ocasiao', 'preco'], cat: 'Ocasião', trilha: 'ocasiao', trilhaAtual: 'Formatura', cor: 'lavanda', pre: 'fo-',
  capa, cartao: capa,
  fatos: [['20 ideias', 'de presente de formatura'], ['3 faixas de preço', 'até R$ 100, até R$ 200 e até R$ 300'], ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee']],
  pouco: [[10, 'Melhor no geral', 'Para levar o notebook ao estágio, ao trabalho e às aulas.'], [1, 'Melhor custo', 'Best-seller sobre hábitos para começar a nova fase.'], [19, 'Mais criativo', 'Tecnologia e praticidade para uma rotina mais independente.']],
  posNemTodo: null,
  marcas: ['A formatura representa o encerramento de uma etapa e o começo de muitas possibilidades', 'O mais importante é escolher algo que tenha significado para a pessoa e que faça sentido na fase que ela está vivendo'],
  links: [['sugestão de presente de Natal', 'sugestao-de-presente-de-natal.html'], ['presentes por ocasião', 'categoria-ocasiao.html']],
  produtos,
};
const dir = path.join(__dirname, '..', 'conteudo', 'posts', SLUG); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length, 'produtos; lojas:', produtos.map(p => Object.keys(p.lojas).length).join(','));
