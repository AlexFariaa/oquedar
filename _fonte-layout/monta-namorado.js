// Monta conteudo/posts/presente-de-natal-para-namorado/post.json (rodar uma vez). índice de "pouco" começa em 0.
// Dados: namorado-lista.js (foto), pesquisa-namorado-amazon.js, -ml.js, -shopee.js, namorado-capa.json. Ordem = 1 a 20 (por preço).
const fs = require('fs'), path = require('path');
const LISTA = require('./namorado-lista.js'), AMZ = require('./pesquisa-namorado-amazon.js'), ML = require('./pesquisa-namorado-ml.js'), SH = require('./pesquisa-namorado-shopee.js');
const HOJE = AMZ.data, SLUG = 'presente-de-natal-para-namorado';
// n -> [nome (igual ao H3), tags, prós, contras, alt]
const T = {
  1: ['Kit de 9 pares de meias invisíveis Puma', ['Meias', 'Dia a dia'], ['Nove pares', 'Algodão'], ['Só modelo sapatilha, sem cano'], 'Kit de 9 pares de meias invisíveis Puma em algodão, nas cores branca, cinza e preta'],
  2: ['Kit para churrasco Tramontina Plenus, 3 peças', ['Churrasco', 'Cozinha'], ['Três peças', 'Aço inox'], ['Só serve a quem faz churrasco'], 'Kit para churrasco Tramontina Plenus com garfo trinchante, faca e pegador em inox, presente para namorado'],
  3: ['Mochila Lenovo Casual B210 para notebook 15,6"', ['Mochila', 'Trabalho'], ['Compartimento acolchoado', 'Tecido resistente à umidade'], ['Notebook de até 15,6 polegadas'], 'Mochila Lenovo Casual B210 preta para notebook de 15,6 polegadas'],
  4: ['Kit QOD Barber Shop Triple Pack', ['Barba', 'Cuidados pessoais'], ['Shampoo, pomada e óleo de barba', 'Três itens em um kit'], ['Para quem já usa produtos de barba e cabelo'], 'Kit QOD Barber Shop Triple Pack com shampoo whisky, pomada Walk e óleo de barba'],
  5: ['Caixa de som i2GO Essential Sound Go', ['Música', 'Tecnologia'], ['Bluetooth 5.0', 'Entrada para cartão micro-SD'], ['Potência de 10 W RMS'], 'Caixa de som Bluetooth i2GO Essential Sound Go preta, à prova de respingos'],
  6: ['Copo de cerveja isolado Stanley', ['Cerveja', 'Churrasco'], ['Parede dupla isolada', 'Empilhável'], ['Uso restrito a bebidas'], 'Copo de cerveja isolado Stanley preto, em aço, empilhável'],
  7: ['Aparador de pelos Mondial Super Groom 10', ['Barba', 'Aparador'], ['10 em 1', 'Pentes de corte inclusos'], ['Para quem apara os pelos em casa'], 'Aparador de pelos Mondial Super Groom 10 com pentes de corte e base de carregamento'],
  8: ['Perfume Nautica Voyage 100 ml', ['Perfume', 'Perfumaria'], ['Notas aquáticas e amadeiradas', 'Fundo de cedro e âmbar'], ['Depende da preferência olfativa'], 'Perfume masculino Nautica Voyage eau de toilette 100 ml, frasco azul, presente de Natal para namorado'],
  9: ['Relógio Casio F-91W', ['Relógio', 'Digital'], ['Cronômetro', 'Alarme'], ['Visor digital pode não agradar a quem prefere analógico'], 'Relógio digital Casio F-91W preto com pulseira de resina'],
  10: ['Fone soundcore P20i da Anker', ['Fone', 'Música'], ['Até 30 horas com o estojo', 'Graves BassUp'], ['Autonomia total conta o estojo'], 'Fone de ouvido Bluetooth sem fio soundcore P20i da Anker preto, com estojo de carga'],
  11: ['Barbeador e aparador Philips OneBlade', ['Barba', 'Barbeador'], ['Apara, modela e barbeia', 'Pentes de 1, 3 e 5 mm'], ['Para quem usa aparador ou barbeador'], 'Barbeador e aparador elétrico Philips OneBlade com pentes de 1, 3 e 5 mm'],
  12: ['Relógio Casio MW240', ['Relógio', 'Analógico'], ['Resistente à água, 50 m', 'Quartzo'], ['Caixa grande, não agrada quem prefere relógio pequeno'], 'Relógio analógico Casio MW240 preto com mostrador dourado e caixa de resina'],
  13: ['Perfume Versace Blue Jeans 75 ml', ['Perfume', 'Perfumaria'], ['Família amadeirada', 'Notas cítricas, lavanda e jasmim'], ['Depende da preferência olfativa'], 'Perfume masculino Versace Blue Jeans eau de toilette 75 ml, frasco azul em lata decorativa'],
  14: ['Toalha de banho Lacoste Heritage', ['Banho', 'Casa'], ['Algodão Supima', 'Seca rápido'], ['Presente discreto, de uso cotidiano'], 'Toalha de banho Lacoste Heritage cinza-clara em algodão Supima'],
  15: ['Kit Guarda Don Alcides para barba', ['Barba', 'Cuidados pessoais'], ['Shampoo, balm e óleo', 'Essência cítrica amadeirada'], ['Para quem cuida da barba'], 'Kit Guarda Don Alcides para barba com shampoo, balm e óleo, em embalagens vermelhas e pretas'],
  16: ['Smartwatch Huawei Band 10', ['Smartwatch', 'Bem-estar'], ['Análise de sono', 'Ultrafino, 8,99 mm'], ['Formato de pulseira, não de relógio tradicional'], 'Smartwatch Huawei Band 10 preto, pulseira inteligente ultrafina com tela de 1,47 polegada'],
  17: ['Perfume Lattafa Asad 100 ml', ['Perfume', 'Eau de parfum'], ['100 ml', 'Alta fixação'], ['Depende da preferência olfativa'], 'Perfume masculino Lattafa Asad eau de parfum 100 ml, frasco preto e dourado'],
  18: ['Relógio Redmi Watch 5 Active', ['Smartwatch', 'Tecnologia'], ['Até 14 dias de bateria', 'Notificações de chamadas e mensagens'], ['Notificações dependem do celular conectado'], 'Smartwatch Redmi Watch 5 Active preto com tela retangular de alta resolução'],
  19: ['Perfume Armaf Club de Nuit Intense', ['Perfume', 'Eau de toilette'], ['Eau de toilette masculino', 'Importado'], ['Família olfativa não informada'], 'Perfume masculino Armaf Club de Nuit Intense eau de toilette, frasco preto'],
  20: ['Headphone soundcore Q20i da Anker', ['Headphone', 'Música'], ['Cancelamento de ruído ativo híbrido', 'Até 40 horas com ANC'], ['Formato over-ear, maior que fones compactos'], 'Headphone Bluetooth soundcore Q20i da Anker preto, com cancelamento de ruído ativo'],
};
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = Object.keys(T).map(Number).map((n, i) => {
  const [nome, perfil, pros, contras, alt] = T[n], [asin, slugFoto] = LISTA[n], [preco, nota, av] = AMZ.a[asin];
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${asin}?tag=oquedar09-20`, nota, avaliacoes: av, preco, verificado: HOJE } };
  const m = ML[n], s = SH[n];
  if (m) { lojas.ml = { url: m[1], preco: m[0], verificado: HOJE }; if (m[3] >= 20) Object.assign(lojas.ml, { nota: m[2], avaliacoes: m[3] }); }
  if (s) lojas.shopee = { url: s[1], preco: s[0], verificado: HOJE };
  return { nome, img: `imagens/posts/${SLUG}/${slugFoto}.webp`, alt, cheia: false, cor: CORES[i % 3], perfil, pros, contras, lojas };
});
const capa = JSON.parse(fs.readFileSync(path.join(__dirname, 'namorado-capa.json'), 'utf8'));
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-03', publicar: '2026-12-03T07:00:00-03:00',
  titulo: 'Presente de Natal para namorado: 20 ideias para surpreender',
  titleTagCompleto: 'Presente de Natal para namorado: 20 ideias até R$ 300',
  desc: 'Presente de Natal para namorado: 20 ideias de perfumes, relógios, fones e cuidados com a barba até R$ 300, sem risco de errar o tamanho.',
  palavraChave: 'presente de Natal para namorado',
  categorias: ['ocasiao', 'relacionamento', 'namoro'], cat: 'Ocasião', trilha: 'ocasiao', trilhaAtual: 'Natal', cor: 'rosa', pre: 'nt-',
  capa, cartao: capa,
  fatos: [['20 ideias', 'de presente de Natal para namorado'], ['3 faixas de preço', 'até R$ 100, até R$ 200 e até R$ 300'], ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee']],
  pouco: [[9, 'Melhor no geral', 'Para quem gosta de música e autonomia.'], [3, 'Melhor custo', 'Três itens para cuidar da barba e do cabelo.'], [5, 'Mais criativo', 'Um acessório para os momentos de churrasco e lazer.']],
  posNemTodo: null,
  marcas: ['O valor está em encontrar uma opção que tenha a ver com a pessoa que vai receber', 'Pensar no que faz parte da rotina dele ajuda a escolher um presente com mais significado, sem comprar algo apenas porque parece uma boa ideia'],
  links: [['presente para amigo secreto criativo', 'presente-para-amigo-secreto-criativo.html'], ['sugestão de presente de Natal', 'sugestao-de-presente-de-natal.html'], ['presentes por namoro', 'categoria-namoro.html']],
  produtos,
};
const dir = path.join(__dirname, '..', 'conteudo', 'posts', SLUG); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length, 'produtos; lojas:', produtos.map(p => Object.keys(p.lojas).length).join(','));
