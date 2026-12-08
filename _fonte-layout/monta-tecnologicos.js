// Monta conteudo/posts/presentes-tecnologicos-para-homens/post.json e a lista de recorte (rodar uma vez). índice de "pouco" = n - 1.
// Amazon lida nas páginas dos produtos (Playwright), ML pela conta de afiliada + gerador em lote, Shopee pelo portal de afiliados. Tudo em 08/12/2026.
const fs = require('fs'), path = require('path');
const SLUG = 'presentes-tecnologicos-para-homens', HOJE = '2026-12-08', raiz = path.join(__dirname, '..');
const ml = (c, p) => ({ url: 'https://meli.la/' + c, preco: p, verificado: HOJE });
const sh = (c, p) => ({ url: 'https://s.shopee.com.br/' + c, preco: p, verificado: HOJE });
// [asin, foto, nome, preço, nota, avaliações, tags, prós, contras, alt, ml, shopee]
const P = [
 ['B0FP9FF295','mini-compressor-de-ar-digital-portatil','Mini compressor de ar digital portátil',56.89,4.6,1923,['Carro','Viagem'],['Bateria recarregável','Mede a pressão na tela'],['Precisa ser carregado antes do uso'],'Mini compressor de ar digital portátil com tela e lanterna, presente tecnológico para homem'],
 ['B0HF1J4CMB','kit-2-rastreadores-para-iphone','Kit com 2 rastreadores para iPhone',59.89,4.5,102,['Rastreador','Viagem'],['Duas unidades','Alerta sonoro'],['Voltado a quem usa iPhone'],'Kit com 2 rastreadores para iPhone, para chaves e mala'],
 ['B0DGK4KN3D','abridor-de-vinho-eletrico-5-em-1','Abridor de vinho elétrico com 5 peças',69.70,4.6,102,['Vinho','Casa'],['Abre com um botão','Vem em caixa de presente'],['Funciona a pilha'],'Abridor de vinho elétrico com acessórios em caixa de presente'],
 ['B0DKWV28CZ','lanterna-tatica-led-recarregavel','Lanterna tática LED recarregável',107.70,4.8,5695,['Camping','Carro'],['Recarga USB','Proteção IP67'],['Facho forte demais para uso delicado'],'Lanterna tática LED recarregável com estojo'],
 ['B0DP1VVFLP','power-bank-basike-20000mah','Power bank Basike 20000 mAh com cabos embutidos',132.89,4.5,1997,['Celular','Viagem'],['Cabos embutidos','Recarga de 22,5 W'],['Pesa mais que um modelo de 10000 mAh'],'Power bank Basike 20000 mAh com cabos embutidos, presente tecnológico masculino',ml('2MLfKht',144),sh('5qAMHdzRyk',114)],
 ['B0DZNXQ45X','carregador-sem-fio-3-em-1-basike','Carregador sem fio Basike 3 em 1',151.05,4.4,1348,['iPhone','Mesa'],['Carrega três aparelhos','Dobrável'],['Pensado para aparelhos Apple'],'Carregador sem fio Basike 3 em 1 magnético dobrável',ml('2fLmZPY',159),sh('5LE5gj1Lzd',159)],
 ['B0156Q085O','samsung-galaxy-smarttag2','Rastreador Samsung Galaxy SmartTag2',161.50,4.7,724,['Rastreador','Samsung'],['Bateria de cerca de 500 dias','Modo perdido'],['Só para celulares Galaxy'],'Rastreador Samsung Galaxy SmartTag2 preto',ml('1wodxcA',146),sh('5VXVt20iee',199)],
 ['B0C5JMWZC9','barra-de-luz-monitor-quntis-rgb','Barra de luz para monitor Quntis RGB',176.70,4.8,1251,['Home office','Games'],['Não ocupa a mesa','Luz traseira RGB'],['Confira o formato do monitor'],'Barra de luz Quntis RGB para monitor'],
 ['B0CVCLGV1W','smartband-samsung-galaxy-fit3','Smartband Samsung Galaxy Fit3',189.05,4.8,14740,['Treino','Saúde'],['Tela de 1,6 polegada','Marca conhecida'],['Não funciona com iPhone'],'Smartband Samsung Galaxy Fit3 grafite'],
 ['B07QBR4BTN','aspirador-portatil-black-decker-apb3600','Aspirador portátil Black+Decker APB3600',189.90,4.3,5354,['Carro','Casa'],['Aspira pó e líquidos','Filtro lavável'],['Recarga demorada'],'Aspirador portátil Black+Decker APB3600 vermelho',ml('2H7ts4m',184),sh('9zzvFHAJV1',249)],
 ['B0GM1LSHQF','fone-jbl-tune-530bt','Fone Bluetooth JBL Tune 530BT',193.44,4.8,1162,['Música','Trabalho'],['Até 76 horas de bateria','Dobrável'],['Cobre as orelhas e pode esquentar'],'Fone Bluetooth JBL Tune 530BT preto, presente de Natal para homem',ml('2tCrWbP',199),sh('AKcldt92p3',209)],
 ['B0D739FJLG','controle-8bitdo-ultimate-2c','Controle sem fio 8BitDo Ultimate 2C',209.00,4.8,6047,['Games','PC'],['Botões extras','Duas formas de conexão'],['Não serve para consoles PlayStation e Xbox'],'Controle sem fio 8BitDo Ultimate 2C para PC e Android',ml('1TmsCTL',218),sh('AAJLRa9gA2',205)],
 ['B085NSXPG4','termometro-thermopro-tp17h-4-sondas','Termômetro de churrasco ThermoPro TP17H com 4 sondas',242.39,4.5,25495,['Churrasco','Cozinha'],['Quatro sondas','Alarme de temperatura'],['Sondas com fio'],'Termômetro de churrasco ThermoPro TP17H com 4 sondas coloridas',ml('2REBCJp',333)],
 ['B0C1QFVYQJ','teclado-mecanico-redragon-kumara-pro','Teclado mecânico sem fio Redragon Kumara Pro',244.81,4.6,507,['Games','Trabalho'],['Layout ABNT2','Três tipos de conexão'],['Sem teclado numérico'],'Teclado mecânico sem fio Redragon Kumara Pro RGB',ml('1zKdtek',296)],
 ['B0CV2FLSXB','lego-technic-koenigsegg-jesko-absolut','LEGO Technic Hipercarro Koenigsegg Jesko Absolut',273.59,4.8,2287,['Montar','Carros'],['Mecanismos que se movem','Vira peça de estante'],['Precisa de tempo para montar'],'LEGO Technic Koenigsegg Jesko Absolut, presente masculino criativo',ml('2gh7R6Y',257)],
 ['B0H1F1VKJT','jbl-go-5','Caixa de som JBL Go 5',297.00,4.9,391,['Música','Viagem'],['Proteção IP68','Cabe no bolso'],['Volume de caixa compacta'],'Caixa de som JBL Go 5 preta à prova d’água',ml('12V56RY',308),sh('9KkES3Cqqp',369)],
 ['B09B8VGCR8','echo-dot-alexa','Echo Dot com Alexa',389.00,4.8,98863,['Casa','Música'],['Comandos de voz','Botão para desligar o microfone'],['Precisa de Wi-Fi e tomada'],'Echo Dot smart speaker com Alexa',ml('2dSsKBM',391)],
 ['B081Z6FQSW','vitrola-raveo-sonetto-chrome','Vitrola Raveo Sonetto Chrome com Bluetooth',499.90,4.7,4428,['Vinil','Decoração'],['Três rotações','Rádio e USB'],['Ocupa um móvel'],'Vitrola Raveo Sonetto Chrome preta com Bluetooth, presente criativo para homem',ml('1vfW7dD',451),sh('AUwBqC8PU4',530)],
 ['B0FNV6GP6K','mouse-logitech-mx-master-3s','Mouse sem fio Logitech MX Master 3S',574.75,4.6,676,['Trabalho','Home office'],['Cliques silenciosos','Funciona em vidro'],['Formato para destros'],'Mouse sem fio Logitech MX Master 3S grafite',ml('13dtbQ2',436),sh('5fqw5L05Jj',612)],
 ['B0G4SL3W21','kindle-16gb','Kindle 16 GB',899.00,4.8,905,['Leitura','Viagem'],['Bateria de até seis semanas','Tela antirreflexo'],['É o item mais caro da lista'],'Kindle 16 GB, leitor digital para presentear homem'],
];
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = P.map(([asin, foto, nome, preco, nota, av, perfil, pros, contras, alt, m, s], i) => {
  const lojas = { amazon: { url: `https://www.amazon.com.br/dp/${asin}?tag=oquedar09-20`, nota, avaliacoes: av, preco, verificado: HOJE } };
  if (m) lojas.ml = m; if (s) lojas.shopee = s;
  return { nome, img: `imagens/posts/${SLUG}/${foto}.webp`, alt, cheia: false, cor: CORES[i % 3], perfil, pros, contras, lojas };
});
// fotos originais e lista do recorte
const F = require(process.argv[2]), orig = path.join(raiz, '_originais-imagens', 'tecnologicos');
fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'tecnologicos-recorte-v2.json'), JSON.stringify(P.map((p, i) => ({ de: p[1] + '.jpg', para: p[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => { for (const p of P) { const d = path.join(orig, p[1] + '.jpg'); if (!fs.existsSync(d)) fs.writeFileSync(d, Buffer.from(await (await fetch(F[p[0]].i)).arrayBuffer())); } console.log('fotos ok'); })();
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Homem sorrindo com fones de ouvido e presente nas mãos, ideia de presentes tecnológicos para homens', largura: 1400, altura: 933, credito: 'Magnific', autor: 'Magnific' };
const post = {
  slug: SLUG, status: 'publicado', data: HOJE,
  titulo: 'Presentes tecnológicos para homens: 20 ideias que ele vai usar de verdade',
  titleTagCompleto: 'Presentes tecnológicos para homens: 20 ideias criativas',
  desc: 'Presentes tecnológicos para homens: 20 ideias úteis e criativas por faixa de preço, com dicas de compatibilidade e preços comparados em lojas.',
  palavraChave: 'presentes tecnológicos para homens',
  categorias: ['genero', 'interesse', 'preco'], cat: 'Interesse', trilha: 'interesse', trilhaAtual: 'Tecnologia', cor: 'lavanda', pre: 'tec-',
  capa, cartao: capa,
  fatos: [['20 ideias', 'de presentes tecnológicos e criativos para homens'], ['3 faixas de preço', 'até R$ 150, até R$ 300 e acima'], ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee']],
  pouco: [[4, 'Melhor no geral', 'Serve para Android e iPhone, todos os dias.'], [0, 'Melhor custo', 'Resolve o pneu murcho sem procurar posto.'], [12, 'Mais criativo', 'Para o churrasqueiro acertar o ponto da carne.']],
  posNemTodo: null,
  marcas: ['qual celular ele usa, porque alguns itens só funcionam bem com iPhone ou com Android', 'Um presente que resolve a reclamação mostra que você estava prestando atenção'],
  links: [['presentes para homens de 30 anos', 'presentes-para-homens-30-anos.html'], ['presente de Natal para namorado', 'presente-de-natal-para-namorado.html'], ['sugestão de presente de Natal por faixa de preço', 'sugestao-de-presente-de-natal.html']],
  produtos,
};
fs.writeFileSync(path.join(raiz, 'conteudo', 'posts', SLUG, 'post.json'), JSON.stringify(post, null, 2));
console.log('post.json', produtos.length);
