// Monta conteudo/posts/presente-para-marido/post.json, baixa as fotos e gera a lista de recorte (rodar uma vez). índice de "pouco" = n - 1.
// Dados: pesquisa-marido-candidatos.json (preço, nota, avaliações) e pesquisa-marido-fichas.json (foto), Amazon em 08/12/2026.
// Nos itens com tamanho (moda e acessórios) a página não mostra preço: vale o da busca do mesmo dia. Só Amazon por enquanto.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-marido', HOJE = '2026-12-08', raiz = path.join(__dirname, '..');
const C = require('./pesquisa-marido-candidatos.json').grupos.flatMap(g => g[1]), F = require('./pesquisa-marido-fichas.json');
// [foto, tags, prós, contras, alt]; o nome vem dos H3 do artigo
const T = [
  ['kit-para-barba-human', ['Barba', 'Cuidados'], ['Três produtos', 'Entra fácil na rotina'], ['Só serve para quem usa barba'], 'Kit para barba Human com shampoo, balm e óleo, presente para marido vaidoso'],
  ['pijama-curto-lupo', ['Conforto', 'Casa'], ['Modelo curto', 'Marca conhecida'], ['Precisa acertar o tamanho'], 'Pijama masculino curto Lupo com camiseta azul e short'],
  ['cinto-catraca-bulliant', ['Couro', 'Moda'], ['Ajuste por catraca', 'Não depende de furos'], ['Visual mais social'], 'Cinto masculino de couro Bulliant com fivela de catraca'],
  ['philips-oneblade', ['Barba', 'Praticidade'], ['Raspa, apara e contorna', 'Fácil de usar'], ['As lâminas precisam de troca com o tempo'], 'Barbeador e aparador elétrico Philips OneBlade'],
  ['chinelo-kenner-kivah', ['Calçado', 'Lazer'], ['Cores discretas', 'Uso diário'], ['Precisa acertar o número'], 'Chinelo Kenner Kivah cinza e preto'],
  ['mochila-lennas-vintage', ['Trabalho', 'Notebook'], ['Cabe notebook', 'Visual diferente'], ['Estilo retrô não agrada a todos'], 'Mochila executiva vintage Lenna’s marrom para notebook'],
  ['tabua-de-frios-lumai', ['Casal', 'Cozinha'], ['Vem com acessórios', 'Boa para os dois'], ['Ocupa espaço no armário'], 'Tábua de frios Lumai de bambu com petisqueira e acessórios'],
  ['kit-cuecas-calvin-klein', ['Moda', 'Dia a dia'], ['Três peças', 'Marca conhecida'], ['Precisa acertar o tamanho'], 'Kit com 3 cuecas trunk Calvin Klein'],
  ['roupao-ny-threads', ['Conforto', 'Casa'], ['Toque macio', 'Gola xale'], ['Pode esquentar no calor'], 'Roupão masculino NY Threads com gola xale'],
  ['relogio-casio-a158wa', ['Relógio', 'Retrô'], ['Leve', 'Cronômetro e alarme'], ['Mostrador pequeno'], 'Relógio digital Casio A158WA prateado, estilo vintage'],
  ['kit-para-vinho-oster', ['Vinho', 'Casal'], ['Abridor elétrico', 'Guarda a garrafa aberta'], ['Funciona a pilha'], 'Kit para vinho Oster Inspire com abridor elétrico em caixa'],
  ['perfume-polo-sport', ['Perfume', 'Frescor'], ['Cheiro cítrico', 'Bom para o dia'], ['Perfil esportivo'], 'Perfume masculino Ralph Lauren Polo Sport'],
  ['bone-tommy-hilfiger', ['Moda', 'Passeio'], ['Marca conhecida', 'Fácil de usar'], ['A cor chama atenção'], 'Boné vermelho Tommy Hilfiger'],
  ['jaqueta-champion', ['Moda', 'Viagem'], ['Leve', 'Fácil de guardar'], ['Não é para frio forte'], 'Jaqueta corta-vento masculina Champion vermelha'],
  ['tenis-democrata-denim-jake', ['Calçado', 'Couro'], ['Vai do trabalho ao passeio', 'Visual arrumado'], ['Precisa acertar o número'], 'Tênis casual de couro Democrata Denim Jake marrom'],
  ['fone-jbl-tune-730bt', ['Música', 'Trabalho'], ['Até 76 horas de bateria', 'Sem fio'], ['Cobre as orelhas e pode esquentar'], 'Fone Bluetooth JBL Tune 730BT preto'],
  ['garrafa-stanley-classic', ['Térmica', 'Viagem'], ['Até 24 horas', 'Aço inox'], ['Pesa na mochila'], 'Garrafa térmica Stanley Classic verde em aço inox'],
  ['estojo-relogios-kamier', ['Coleção', 'Viagem'], ['Quatro vagas', 'Fecho com senha'], ['Só faz sentido para quem tem relógios'], 'Estojo porta-relógios Kamier de couro com senha'],
  ['copos-whisky-mixology', ['Uísque', 'Presente'], ['Caixa de madeira', 'Pedras para gelar'], ['Para quem bebe uísque'], 'Kit de copos de uísque Mixology & Craft em caixa de presente para marido'],
  ['carteira-tommy-hilfiger', ['Couro', 'Todo dia'], ['Bloqueio RFID', 'Vem em caixa de presente'], ['Modelo fino leva menos coisas'], 'Carteira masculina Tommy Hilfiger de couro preto'],
  ['cafeteira-tres-lov', ['Café', 'Cozinha'], ['Compacta', 'Várias bebidas'], ['Usa cápsulas próprias'], 'Cafeteira TRES LOV 3 Corações vermelha'],
  ['lego-mclaren-senna', ['Colecionar', 'Carros'], ['Minifigura do Senna', 'Vira peça de estante'], ['Precisa de tempo para montar'], 'LEGO McLaren MP4/4 com minifigura de Ayrton Senna, presente criativo para marido'],
  ['decantador-royal-reserve', ['Uísque', 'Bar'], ['Conjunto completo', 'Bonito no bar'], ['Ocupa espaço'], 'Decantador de uísque Royal Reserve com copos em caixa de madeira'],
  ['perfume-1-million', ['Perfume', 'Noite'], ['Marcante', 'Frasco dourado'], ['Intenso para o escritório'], 'Perfume 1 Million Paco Rabanne 100 ml'],
  ['perfume-212-vip-black', ['Perfume', 'Romântico'], ['Intenso', 'Para ocasiões especiais'], ['Melhor escolher se ele gosta de cheiro forte'], 'Perfume 212 VIP Black Carolina Herrera 100 ml'],
  ['vitrola-chrome', ['Vinil', 'Casal'], ['Bluetooth e rádio', 'Bivolt'], ['Os discos são comprados à parte'], 'Vitrola Chrome marrom com Bluetooth, presente para marido que ama música'],
  ['oculos-ray-ban-chris', ['Óculos', 'Estilo'], ['Clássico', 'Combina com tudo'], ['Caimento varia com o rosto'], 'Óculos de sol Ray-Ban Chris masculino'],
  ['smartwatch-amazfit-bip-6', ['Treino', 'Saúde'], ['GPS', 'Até 14 dias de bateria'], ['Precisa do aplicativo no celular'], 'Smartwatch Amazfit Bip 6 preto'],
  ['mala-samsonite-fiero', ['Viagem', 'Casal'], ['Quatro rodinhas', 'Rígida'], ['Confira as medidas da companhia aérea'], 'Mala de bordo Samsonite Fiero preta com rodinhas'],
  ['jbl-flip-7', ['Música', 'Lazer'], ['À prova d’água', 'Até 16 horas'], ['Som de caixa portátil'], 'Caixa de som JBL Flip 7 preta'],
  ['kit-churrasco-poligo', ['Churrasco', 'Presente'], ['26 peças', 'Maleta de alumínio'], ['Investimento alto'], 'Kit churrasco Poligo 26 peças em maleta de alumínio, presente para marido churrasqueiro'],
  ['kindle-16gb', ['Leitura', 'Viagem'], ['Bateria de semanas', 'Tela antirreflexo'], ['Livros comprados à parte'], 'Kindle 16 GB grafite'],
  ['gopro-hero13', ['Aventura', 'Viagem'], ['Filma em 5,3K', 'Vem com acessórios'], ['É o item mais caro da lista'], 'Câmera de ação GoPro HERO13 Black com acessórios'],
];
const md = fs.readFileSync(path.join(raiz, 'conteudo', 'posts', SLUG, 'artigo.md'), 'utf8');
const nomes = [...md.matchAll(/^### \d+\. (.+)$/gm)].map(m => m[1].trim());
if (nomes.length !== 33 || T.length !== 33 || C.length !== 33) throw new Error('contagem ' + nomes.length + ' ' + T.length + ' ' + C.length);
const busca = {};
for (const f of process.argv.slice(2)) for (const r of Object.values(require(f))) for (const x of r) busca[x.a] ??= x;
const num = s => +String(s).replace(/[^\d,]/g, '').replace(',', '.');
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map(([foto, perfil, pros, contras, alt], i) => {
  const c = C[i], f = F[c.num];
  const preco = num((f.p || '').trim() || busca[c.asin].p);
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${c.asin}?tag=oquedar09-20`, nota: +c.r.replace(',', '.'), avaliacoes: c.v, preco, verificado: HOJE } };
  return { nome: nomes[i], img: `imagens/posts/${SLUG}/${foto}.webp`, alt, cheia: false, cor: CORES[i % 3], perfil, pros, contras, lojas };
});
const orig = path.join(raiz, '_originais-imagens', 'marido');
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'marido-recorte-v2.json'), JSON.stringify(T.map((p, i) => ({ de: p[0] + '.jpg', para: p[0] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => { for (let i = 0; i < T.length; i++) { const d = path.join(orig, T[i][0] + '.jpg'); if (!fs.existsSync(d)) fs.writeFileSync(d, Buffer.from(await (await fetch(F[C[i].num].i || C[i].i)).arrayBuffer())); } console.log('fotos ok'); })();
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mulher cobrindo os olhos do marido para fazer surpresa, os dois sorrindo ao pôr do sol, ideia de presente para marido', largura: 1400, altura: 933, credito: 'Lummi', autor: 'lébéa' };
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-10', publicar: '2026-12-10T07:00:00-03:00',
  titulo: 'Presente para marido: 33 ideias para surpreender em qualquer data',
  titleTagCompleto: 'Presente para marido: 33 ideias de aniversário e Natal',
  desc: 'Presente para marido: 33 ideias por faixa de preço para aniversário, bodas ou Natal, com dicas para o churrasqueiro, o vaidoso e o viajante.',
  palavraChave: 'presente para marido',
  categorias: ['relacionamento', 'genero', 'ocasiao'], cat: 'Relacionamento', trilha: 'relacionamento', trilhaAtual: 'Marido', cor: 'rosa', pre: 'mar-',
  capa, cartao: capa,
  fatos: [['33 ideias', 'de presente para marido'], ['3 faixas de preço', 'até R$ 150, até R$ 300 e acima'], ['Preços da Amazon', 'conferidos em 08/12/2026']],
  pouco: [[19, 'Melhor no geral', 'Útil todos os dias e já vem em caixa.'], [6, 'Melhor custo', 'Rende muitas noites de queijos a dois.'], [21, 'Mais criativo', 'Para montar a lembrança das corridas do Senna.']],
  posNemTodo: null,
  marcas: ['o que costuma funcionar é um presente que encaixa na rotina dele', 'Não é o valor que faz o presente ser bom'],
  links: [['presentes para homens de 30 anos', 'presentes-para-homens-30-anos.html'], ['presentes tecnológicos para homens', 'presentes-tecnologicos-para-homens.html'], ['presentes para quem gosta de cerveja', 'presentes-para-quem-gosta-de-cerveja.html']],
  produtos,
};
fs.writeFileSync(path.join(raiz, 'conteudo', 'posts', SLUG, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length, produtos.map(p => p.lojas.amazon.preco).join(' '));
