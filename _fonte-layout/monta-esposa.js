// Monta conteudo/posts/presente-para-esposa/post.json, completa a lista de sugestões no artigo, baixa as fotos e gera a lista de recorte.
// Dados: pesquisa-esposa-candidatos.json (preço, nota, avaliações) e pesquisa-esposa-fichas.json (foto), Amazon em 08/12/2026.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-esposa', HOJE = '2026-12-08', raiz = path.join(__dirname, '..');
const C = require('./pesquisa-esposa-candidatos.json').grupos.flatMap(g => g[1]), F = require('./pesquisa-esposa-fichas.json');
// foto|tags|prós|contra|alt
const T = `colar-coracao-do-oceano|Joia,Romântico|Coração azul;Desenho delicado|Peça simples, não é joia fina|Colar com coração azul de zircônia Coração do Oceano, ideia de presente para esposa
conjunto-ponto-de-luz|Joia,Clássico|Colar e brincos;Hipoalergênico|É banhado, pede cuidado|Conjunto de colar e brincos ponto de luz banhado a prata 925
caixa-de-musica|Lembrança,Romântico|Gravação na tampa;Engrenagens à mostra|Bem pequena|Caixa de música de madeira com manivela e gravação para esposa
kit-bombas-de-banho|Banho,Descanso|15 unidades;Várias fragrâncias|Rende mais com banheira|Kit Excalla com 15 bombas de banho coloridas
cesta-azul|Cesta,Autocuidado|Vem montada;Várias peças|Produto importado|Cesta de presente azul para mulher com copo, vela e meias
tabua-de-frios-lumai|Casal,Cozinha|Vem com acessórios;Boa a dois|Ocupa espaço|Tábua de frios LUMAI de bambu com petisqueira e facas
modelador-taiff-curves|Cabelo,Beleza|Bivolt;Revestimento cerâmico|Pede prática no começo|Modelador de cachos Taiff Curves 25 mm
prancha-philips|Cabelo,Rotina|Seis temperaturas;Íons|Visual simples para presente|Prancha alisadora Philips ThermoProtect
perfume-lattafa-yara|Perfume,Doce|100 ml;Boa fixação|Cheiro adocicado não agrada a todas|Perfume feminino Lattafa Yara 100 ml
smartwatch-galaxy-fit3|Treino,Rotina|Tela grande;Leve|Melhor com celular Android|Smartwatch Samsung Galaxy Fit3 rosé
kit-girassol|Cesta,Alegria|Nove peças;Caixa pronta|Produto importado|Kit presente de girassol com 9 peças para mulher
fone-jbl-tune-520bt|Música,Rotina|Sem fio;Ajuste no aplicativo|Cobre pouco o ruído externo|Fone Bluetooth JBL Tune 520BT preto
cesta-spa-ceu-estrelado|Cesta,Spa|Vem com colar;Tema de estrelas|Produto importado|Cesta spa céu estrelado com copo e colar, presente para esposa
kit-victorias-secret-bare-vanilla|Banho,Perfume|Névoa e loção;Cabe na bolsa|Frascos pequenos|Kit Victoria’s Secret Bare Vanilla com névoa e loção
lego-orquidea|Flores,Criativo|Não murcha;Decora a casa|Leva tempo para montar|LEGO Orquídea 10311 montada em vaso
kit-natura-essencial|Perfume,Kit|Três itens;Marca conhecida|Cheiro é gosto pessoal|Kit Natura Essencial feminino com perfume, desodorante e creme
pijama-cetim-5-pecas|Conforto,Casa|Cinco peças;Toque macio|Precisa acertar o tamanho|Conjunto de pijama de cetim feminino com 5 peças
necessaire-kipling|Viagem,Organização|Leve;Resistente|Só a bolsa, sem itens|Nécessaire de viagem feminina Kipling
lego-buque-flores-silvestres|Flores,Criativo|Colorido;Montagem relaxante|Vaso não incluído|LEGO Buquê de flores silvestres 10313, presente criativo para esposa
escova-secadora-taiff|Cabelo,Praticidade|Bivolt;Seca e modela|Poucas avaliações ainda|Escova secadora Taiff Tourmaline
rosa-encantada-cupula|Romântico,Decoração|Luz de LED;Cúpula de vidro|Funciona a pilha|Rosa encantada da Bela e a Fera em cúpula de vidro com LED
perfume-la-vie-est-belle|Perfume,Elegante|Marcante;Clássico|Intenso para dias quentes|Perfume Lancôme La Vie est Belle feminino
colar-rommanel-coracao|Joia,Dourado|Banho de ouro 18k;Ajustável|Pingente pequeno|Colar Rommanel dourado com coração de zircônia rosa
bolsa-calvin-klein-lucy|Moda,Organização|Três divisórias;Três jeitos de usar|Material sintético|Bolsa tiracolo Calvin Klein Lucy
porta-joias-kendal|Organização,Joias|Gavetas e espelho;Interior macio|Ocupa espaço na cômoda|Porta-joias Kendal preto com gavetas e espelho
oculos-ray-ban-erika|Óculos,Estilo|Proteção UV;Vem com estojo|Caimento varia com o rosto|Óculos de sol feminino Ray-Ban Erika
perfume-my-way|Perfume,Floral|Floral luminoso;Frasco bonito|Investimento alto|Perfume Giorgio Armani My Way feminino
massageador-pescoco-ombros|Descanso,Saúde|Sem fio;Com aquecimento|Não substitui fisioterapia|Massageador shiatsu para pescoço e ombros sem fio
cafeteira-nespresso-essenza|Café,Cozinha|Compacta;Fácil de usar|Conferir a voltagem|Cafeteira Nespresso Essenza Mini preta
vitrola-chrome|Música,Casal|Bluetooth e rádio;Bivolt|Discos à parte|Vitrola Chrome preta com Bluetooth
instax-mini-12|Fotos,Memórias|Foto na hora;Fácil de usar|Filme à parte|Câmera instantânea Fujifilm Instax Mini 12 lilás, presente para esposa
pijama-victorias-secret|Conforto,Marca|Cetim;Marca desejada|Precisa acertar o tamanho|Pijama de cetim Victoria’s Secret com camisa e shorts
pulseira-swarovski|Joia,Elegante|Fecho ajustável;Brilho delicado|Investimento alto|Pulseira Swarovski dourada com cristais
kindle-16gb|Leitura,Viagem|Bateria de semanas;Leve|Livros à parte|Kindle 16 GB
relogio-michael-kors-pyper|Relógio,Elegante|Pulseira de couro;Caixa de aço|É o item mais caro|Relógio feminino Michael Kors Pyper com pulseira de couro`.split('\n').map(l => l.split('|'));
const arq = path.join(raiz, 'conteudo', 'posts', SLUG, 'artigo.md');
let md = fs.readFileSync(arq, 'utf8');
const nomes = [...md.matchAll(/^## \d+\. (.+)$/gm)].map(m => m[1].trim());
if (nomes.length !== 35 || T.length !== 35 || C.length !== 35) throw new Error('contagem ' + nomes.length + ' ' + T.length + ' ' + C.length);
fs.writeFileSync(arq, md.replace(/(## Sugestões de Presentes Para Esposa\n\n)[\s\S]*?(\n## Como)/, (_, a, b) => a + nomes.map(n => '- ' + n).join('\n') + '\n' + b));
const num = s => +String(s).replace(/[^\d,]/g, '').replace(',', '.');
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map(([foto, tags, pros, contra, alt], i) => {
  const c = C[i], f = F[c.num];
  if (f.asin !== c.asin) throw new Error('asin ' + i);
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${c.asin}?tag=oquedar09-20`, nota: +c.r.replace(',', '.'), avaliacoes: c.v, preco: num(f.p), verificado: HOJE } };
  return { nome: nomes[i], img: `imagens/posts/${SLUG}/${foto}.webp`, alt, cheia: false, cor: CORES[i % 3], perfil: tags.split(','), pros: pros.split(';'), contras: [contra], lojas };
});
const orig = path.join(raiz, '_originais-imagens', 'esposa'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'esposa-recorte-v2.json'), JSON.stringify(T.map((p, i) => ({ de: p[0] + '.jpg', para: p[0] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => { for (let i = 0; i < T.length; i++) { const d = path.join(orig, T[i][0] + '.jpg'); if (!fs.existsSync(d)) fs.writeFileSync(d, Buffer.from(await (await fetch(F[C[i].num].i)).arrayBuffer())); } console.log('fotos ok'); })();
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mulher sorrindo ao abrir um cartão ao lado do marido, com buquê de flores no colo, ideias de presente para esposa', largura: 1400, altura: 933, credito: 'Lummi' };
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-11', publicar: '2026-12-11T07:00:00-03:00',
  titulo: 'Ideias de presente para esposa: 35 sugestões para surpreender',
  titleTagCompleto: 'Ideias de presente para esposa: 35 sugestões especiais',
  desc: 'Ideias de presente para esposa: 35 sugestões com joias, perfumes, kits e mimos românticos para aniversário, Natal ou uma surpresa sem data.',
  palavraChave: 'ideias de presente para esposa',
  categorias: ['relacionamento', 'genero', 'ocasiao'], cat: 'Relacionamento', trilha: 'relacionamento', trilhaAtual: 'Esposa', cor: 'rosa', pre: 'esp-',
  capa, cartao: capa,
  fatos: [['35 ideias', 'de presente para esposa'], ['4 perfis', 'romântica, vaidosa, descanso e a dois'], ['Preços da Amazon', 'conferidos em 08/12/2026']],
  pouco: [[21, 'Melhor no geral', 'Perfume clássico, com cara de presente importante.'], [5, 'Melhor custo', 'Rende muitas noites de queijos a dois.'], [18, 'Mais criativo', 'Um buquê para montar e nunca murchar.']],
  posNemTodo: null,
  marcas: ['Esposa quer se sentir vista e valorizada', 'ajudam a dizer "eu pensei em você"'],
  links: [['presente para marido', 'presente-para-marido.html'], ['presente de Natal para amiga', 'presente-de-natal-para-amiga.html'], ['presente para 1 mês de namoro', 'presente-1-mes-de-namoro.html']],
  produtos,
};
fs.writeFileSync(path.join(raiz, 'conteudo', 'posts', SLUG, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length);
