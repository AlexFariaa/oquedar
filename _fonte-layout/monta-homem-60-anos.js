// Monta conteudo/posts/presente-para-homem-de-60-anos/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 24/12/2026 (Playwright): pesquisa-homem-60-anos-candidatos.json. Depois: aplicar-loja.js para ML e Shopee.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-homem-de-60-anos', HOJE = '2026-12-24', KW = 'presente para homem de 60 anos', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-homem-60-anos-candidatos.json').itens.map(x => [x.asin, x])), TX = require('./textos-homem-60-anos.js');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`8543107792|livro-pai-me-conta-a-sua-historia|Livro Pai, me conta a sua história?|Família,Memória|Vira lembrança para os filhos;Preço em conta|Só para quem é pai|Capa do livro Pai, me conta a sua história?, de Elma van Vliet, presente para pai de 60 anos
B00V8IMTBG|stanley-alicate-multiferramentas|Alicate multiferramentas Stanley|Consertos,Camping|Várias ferramentas em uma;Vem com capinha|Não substitui uma caixa completa|Alicate multiferramentas Stanley aberto ao lado da capinha preta
B0CV91X2TK|radio-retro-bluetooth-vermelho|Rádio retrô com Bluetooth|Música,Futebol|Visual nostálgico;Fácil de carregar|Som para ambientes pequenos|Rádio portátil retrô AM e FM com Bluetooth, vermelho e preto, com alça
B07ZRWVG38|oculos-de-sol-polarizado-masculino|Óculos de sol polarizado|Estilo,Ar livre|Discreto;Reduz reflexos|Não tem grau|Óculos de sol masculino polarizado com armação fina de metal
B08DT66C7L|ruvolo-tacas-de-cerveja|Jogo de taças de cerveja Ruvolo|Cerveja,Amigos|Um rótulo em cada taça;Boas para receber|Vidro pede cuidado|Seis taças de cerveja Ruvolo com rótulos coloridos no balcão de um bar
B0DM9PLZJM|ical-album-de-fotos-floral|Álbum de fotos Ical|Família,Memória|Bastante espaço;Ótimo para surpresa|Capa florida não agrada a todos|Álbum de fotos Ical com capa verde florida e a palavra felicidade
B0CCBS5XFF|necessaire-masculina-de-couro|Nécessaire de couro|Viagem,Dia a dia|Couro legítimo;Alça firme|Couro não gosta de água|Nécessaire masculina de couro legítimo marrom com alça lateral
B076WXPCYM|mor-cadeira-de-praia-reclinavel|Cadeira de praia reclinável Mor|Praia,Descanso|Reclina bastante;Leve para carregar|Precisa de espaço no carro|Cadeira de praia reclinável Mor de alumínio com tecido azul
B0G4WZRQ24|kit-caipirinha-coqueteleira-inox|Kit de caipirinha com coqueteleira|Drinks,Receber amigos|Completo;Fica bonito à mostra|Bebida e frutas à parte|Kit de caipirinha com coqueteleira em inox e suporte de madeira, presente para homem de 60 anos
B0DGGCB94F|bulliant-cinto-de-couro-marrom|Cinto de couro Bulliant|Estilo,Trabalho|Ajuste preciso;Casual e social|Confira a medida antes|Cinto masculino Bulliant de couro marrom com fivela de catraca
B0DPXVV66G|kit-de-pesca-vara-e-molinete|Kit de pesca com vara e molinete|Pesca,Natureza|Para peixe grande;Vara em duas partes|Não serve para todo tipo de pesca|Kit de pesca com vara e molinete pretos
B0G4NG7ZC5|hyatto-tabua-de-queijos-bambu|Tábua de queijos Hyatto Home|Mesa,Receber amigos|Facas nas gavetinhas;Chega em caixa bonita|Queijos à parte|Tábua de queijos Hyatto Home de bambu e ardósia com facas
B0CR1SBMVF|sandalia-masculina-de-couro|Sandália masculina de couro|Conforto,Casa|Confortável;Mais arrumada que chinelo|Precisa saber o número|Sandália masculina de couro preta aberta atrás, com costuras brancas
B0CVCLGV1W|samsung-galaxy-fit3|Pulseira Samsung Galaxy Fit3|Esporte,Tecnologia|Leve no pulso;Tela fácil de ler|Só para celular Android|Pulseira inteligente Samsung Galaxy Fit3 grafite
B0CZPTP9JX|stanley-porta-lata-termico|Porta-lata térmico Stanley|Churrasco,Praia|Mantém a lata gelada;Marca querida|Confira o formato da lata|Porta-lata térmico Stanley preto com borda de inox
B09ZKK57SC|pochete-masculina-de-couro|Pochete de couro|Viagem,Passeio|Mãos livres;Vários bolsos|Tem quem ainda torça o nariz|Pochete masculina de couro legítimo preta com zíperes dourados
B0G1CBZHZR|teka-roupao-de-algodao|Roupão de algodão Teka|Conforto,Banho|Macio;Dá para bordar o nome|Precisa saber o tamanho|Roupão branco Teka de algodão dobrado sobre a bancada do banheiro
B09T355RD7|frameo-porta-retrato-digital|Porta-retrato digital Frameo|Família,Tecnologia|Família manda fotos de longe;Parece um quadro|Precisa de Wi-Fi em casa|Porta-retrato digital Frameo com Wi-Fi e aplicativo no celular, presente de aniversário de 60 anos
B07Y4MNGW8|binoteck-binoculo|Binóculo Binoteck|Natureza,Viagem|Bom para ver aves;Vem com bolsa|Pesa um pouco no pescoço|Binóculo Binoteck preto com lentes esverdeadas
B00FKL81I2|timberland-carteira-de-couro|Carteira de couro Timberland|Estilo,Dia a dia|Clássica;Couro bonito|Não é fininha|Carteira masculina Timberland de couro marrom com costura aparente
B0FFN9YJCG|rede-de-descanso-casal-caramelo|Rede de descanso de casal|Descanso,Casa|Muda a cara da varanda;Cabe companhia|Precisa de ganchos firmes|Rede de descanso de casal em algodão caramelo com franjas
B0C8JQS1DB|tramontina-kit-de-jardinagem|Kit de jardinagem Tramontina|Jardim,Horta|Tudo em uma bolsa;Bom para iniciantes|Mudas e vasos à parte|Kit de jardinagem Tramontina em bolsa cinza e laranja com ferramentas e luvas
B07QN1H9TK|santino-mala-de-bordo|Mala de bordo Santino|Viagem,Trabalho|Visual diferente;Rodinhas giratórias|Confira a regra da companhia aérea|Mala de bordo rígida Santino cinza com detalhes caramelo
B0BJ35JHXN|pulse-vitrola-morrison|Vitrola Pulse Morrison|Música,Decoração|Toca disco e celular;Linda na sala|Discos à parte|Vitrola retrô Pulse Morrison de madeira com tampa transparente, presente para homem de 60 anos
B08W2HVRRG|orient-relogio-masculino-de-couro|Relógio Orient com pulseira de couro|Estilo,Data especial|Elegante e discreto;Bom para gravar a data|Investimento maior|Relógio masculino Orient com mostrador escuro e pulseira de couro marrom
B0837436BH|royal-reserve-decantador-de-uisque|Decantador de uísque Royal Reserve|Bebida,Decoração|Caixa de madeira linda;Conjunto completo|Só para quem aprecia|Conjunto Royal Reserve com decantador de uísque, copos e pedras em caixa de madeira
B0BX8XKNYK|fujifilm-instax-mini-12|Câmera Instax Mini 12|Fotografia,Festa|Foto na hora;Anima a festa|Filme à parte|Câmera instantânea Fujifilm Instax Mini 12 branca com foto saindo
B0FSH5MG9F|tommy-hilfiger-camisa-polo|Camisa polo Tommy Hilfiger|Estilo,Passeio|Fácil de combinar;Marca conhecida|Precisa saber o tamanho|Camisa polo masculina Tommy Hilfiger branca com detalhes na gola
B09B2TSNNN|amazon-echo-show-5|Echo Show 5|Tecnologia,Família|Funciona por voz;Faz chamada de vídeo|Precisa de Wi-Fi em casa|Echo Show 5 preto com um filme passando na tela
B0FHLWXQ52|stanley-jarra-termica|Jarra térmica Stanley|Churrasco,Receber amigos|Cada um se serve;Segura o gelo|Grande para o dia a dia|Jarra térmica Stanley creme e azul com torneirinha`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  '8543107792 B00V8IMTBG B0CV91X2TK B07ZRWVG38 B08DT66C7L B0DM9PLZJM',
  'B0CCBS5XFF B0DPXVV66G B0G4WZRQ24 B0DGGCB94F B076WXPCYM B0CVCLGV1W B0G4NG7ZC5 B0CR1SBMVF B0CZPTP9JX B09ZKK57SC B0G1CBZHZR',
  'B09T355RD7 B07Y4MNGW8 B00FKL81I2 B0FFN9YJCG B07QN1H9TK B0C8JQS1DB',
  'B0BJ35JHXN B08W2HVRRG B0BX8XKNYK B0837436BH B0FSH5MG9F B09B2TSNNN B0FHLWXQ52',
].map(g => g.split(' '));
const FAIXA = [[0, 100], [100, 200], [200, 400], [400, 9999]];
const preco = a => +F[a].preco.replace(/[^0-9,]/g, '').replace(',', '.');
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a]) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if (p <= FAIXA[k][0] || p > FAIXA[k][1]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Presente para homem de 60 anos: 30 ideias para celebrar

Ele diz que não precisa de nada. Diz isso todo ano, aliás. Só que agora a data é redonda, a família está combinando a festa, e "nada" não cabe em papel de presente.

Escolher um presente para homem de 60 anos parece difícil porque ele já comprou quase tudo o que queria. A saída é mudar a pergunta. Em vez de "o que falta para ele?", pense em "o que ele gosta de fazer?".

E ele faz bastante coisa. Trabalha, viaja, cuida do jardim, pega estrada para pescar, chama os amigos para um churrasco, redescobre os discos da juventude. Sessenta anos hoje é uma idade de planos, não de poltrona. O presente pode acompanhar esse ritmo.

Por isso, fuja das piadas sobre idade e dos itens que ninguém pediu. Um relógio bonito, uma mala nova, um livro para ele contar a própria história ou uma rede para a varanda dizem algo bem melhor: "eu presto atenção em você".

Reunimos 30 ideias, a partir de cerca de R$ 60, para o pai, o marido, o irmão, o sogro, o chefe ou aquele amigo de uma vida inteira. Tem opção para quem não sai de casa sem perfume e para quem passa o domingo de bermuda.

Elas estão separadas por faixa de preço. Se quiser um atalho, vá direto à parte dos perfis, mais abaixo, e escolha pelo jeito dele.

## Como escolhemos estes presentes para homens de 60 anos

Começamos pelo que um homem dessa idade gosta de viver, e não pelo número no bolo. Entraram ideias de lazer, conforto, viagem, mesa, estilo, tecnologia e memória de família, para a lista não virar só ferramenta e bebida.

Demos preferência a marcas conhecidas e a produtos bem avaliados por quem comprou. Também avisamos quando é preciso saber o tamanho, o tipo de celular ou o gosto dele antes de fechar a compra.

Os preços mudam com frequência, então confira o valor atualizado na loja.

## Presente para homem de 60 anos até R$ 100

Dá para emocionar gastando pouco. Estas ideias funcionam sozinhas, para um amigo ou colega, ou juntas em uma caixa montada por você.

${G[0].map(bloco).join('\n')}
## Presentes de 60 anos entre R$ 100 e R$ 200

Aqui estão os presentes do dia a dia, aqueles que ele usa tanto que acaba lembrando de quem deu.

${G[1].map(bloco).join('\n')}
## Ideias de R$ 200 a R$ 400 para um aniversário de 60 anos

Uma faixa boa para filhos, irmãos e casais que querem dar algo mais marcante.

${G[2].map(bloco).join('\n')}
## Presente especial para os 60 anos dele, acima de R$ 400

Para quem quer celebrar a data em grande estilo ou juntar a turma e dividir. Uma lista de cinco pessoas já muda bastante a conta.

${G[3].map(bloco).join('\n')}
## Qual Presente Combina com Cada Homem de 60 Anos?

A idade é a mesma, mas os homens são bem diferentes. Veja com qual destes ele se parece.

### O que não para em casa

Fim de semana é para sair, e a agenda dele está mais cheia do que a sua:

${lista(['B07QN1H9TK', 'B07Y4MNGW8', 'B0DPXVV66G', 'B09ZKK57SC', 'B0CVCLGV1W'])}

### O que adora receber gente

A casa dele é o ponto de encontro, e sempre cabe mais um:

${lista(['B0FHLWXQ52', 'B0G4WZRQ24', 'B0G4NG7ZC5', 'B08DT66C7L', 'B0CZPTP9JX'])}

### O que gosta de se vestir bem

Camisa passada, perfume escolhido e nenhum exagero:

${lista(['B08W2HVRRG', 'B0FSH5MG9F', 'B00FKL81I2', 'B0DGGCB94F', 'B07ZRWVG38'])}

### O que é apegado à família e às lembranças

Se emociona com foto antiga, mesmo jurando que não:

${lista(['8543107792', 'B09T355RD7', 'B0DM9PLZJM', 'B0BX8XKNYK', 'B0BJ35JHXN'])}

### O que sabe aproveitar o descanso

Trabalhou bastante e não sente culpa nenhuma de um cochilo:

${lista(['B0FFN9YJCG', 'B0G1CBZHZR', 'B076WXPCYM', 'B0CR1SBMVF', 'B0CV91X2TK'])}

## O Que Evitar ao Presentear um Homem de 60 Anos

O maior tropeço é presentear a idade em vez da pessoa. Caneca com piada de velho, kit de remédio de brincadeira e camiseta de "sessentão enferrujado" rendem uma risada e vão para a gaveta.

Outro cuidado é não transformar o presente em recado. Se ele não pediu para emagrecer, se organizar ou ficar mais em casa, deixe esse assunto fora do embrulho.

E desconfie do que é "para homem" no automático. Nem todo mundo bebe, pesca ou torce para um time. Cinco minutos de conversa com a esposa, um filho ou um amigo valem mais do que uma hora de busca.

## Como Deixar os 60 Anos Dele Inesquecíveis

Convide a família para escrever sessenta motivos para gostar dele, um em cada papelzinho. Coloque tudo em um pote e entregue com o presente. Quase não custa e costuma ser a parte mais comentada da noite.

Outra ideia é juntar o objeto a um programa: a mala com um roteiro, a vitrola com uma tarde de discos, a vara de pesca com a data já marcada. Quem recebe ganha duas vezes.

Se vier muita gente, dividam um presente maior e façam um cartão só, cheio de assinaturas. É esse cartão que ele vai guardar.

## Perguntas Frequentes

### O que dar de presente para um homem de 60 anos?

Relógio, mala de bordo, vitrola, porta-retrato digital, nécessaire de couro e kit de jardinagem agradam perfis bem diferentes. O melhor caminho é partir do que ele gosta de fazer no tempo livre.

### O que dar para um homem de 60 anos que já tem tudo?

Aposte em memória ou em experiência. O livro para o pai contar a própria história, o álbum montado pela família e a câmera instantânea na festa não competem com nada que ele já tenha.

### Qual presente dar para o pai de 60 anos?

O porta-retrato digital, o relógio Orient e o livro "Pai, me conta a sua história?" têm bastante significado quando vêm dos filhos. Para um pai mais prático, vá de alicate multiferramentas ou de carteira de couro.

### Qual é um bom presente de 60 anos para o marido?

Pense em algo que os dois aproveitem: a mala para uma viagem a dois, a rede de casal, a vitrola ou o binóculo para passeios. Se ele for vaidoso, a polo e o relógio são boas escolhas.

### Quanto gastar em um presente de 60 anos?

Depende da relação. Para amigos e colegas, há boas ideias por menos de R$ 100. Para a família, muita gente prefere dividir um presente de valor maior, já que é uma data redonda.

### Qual presente barato serve para um homem de 60 anos?

O alicate multiferramentas, os óculos de sol, o rádio retrô e as taças de cerveja custam menos de R$ 100 e não têm cara de lembrancinha.

### Tecnologia é um bom presente para homens de 60 anos?

É, desde que seja útil para ele e já chegue configurada. Assistente com tela, porta-retrato digital e pulseira para acompanhar o treino são fáceis de usar no dia a dia.

## Sessenta Anos Merecem um Presente com a Cara Dele

No fim, ele pode até repetir que não precisava. Mas vai notar se você lembrou da banda preferida, do peixe que escapou, do lugar que ele sempre quis conhecer. É aí que mora o presente, seja ele de sessenta ou de seiscentos reais.

Escolha uma ideia da lista, escreva algumas linhas de próprio punho e entregue com um abraço demorado.

Se ainda quiser olhar outras opções, veja as ideias de presente para marido, a lista de presente para chefe e a de presente para quem gosta de ler. Para os filhos e sobrinhos dele, temos presentes para homens de 30 anos.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], f = F[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
    lojas: { amazon: { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: +f.nota.replace(',', '.'), avaliacoes: +f.avaliacoes } } };
});
// mantém Mercado Livre e Shopee já aplicados, se este script rodar de novo
const arqPost = path.join(dirp, 'post.json');
if (fs.existsSync(arqPost)) { const antes = Object.fromEntries(JSON.parse(fs.readFileSync(arqPost, 'utf8')).produtos.map(p => [p.lojas.amazon.url, p.lojas])); for (const p of produtos) for (const l of ['ml', 'shopee']) { const v = antes[p.lojas.amazon.url]; if (v && v[l]) p.lojas[l] = v[l]; } }
// Mercado Livre pesquisado em 24/12 (motivo de cada ausente no arquivo)
const ML = require('./pesquisa-homem-60-anos-ml.js');
T.forEach((t, i) => { if (ML[t[0]]) produtos[i].lojas.ml = ML[t[0]]; });
const SH = require('./pesquisa-homem-60-anos-shopee.js');
T.forEach((t, i) => { if (SH[t[0]]) produtos[i].lojas.shopee = SH[t[0]]; });
// capa indicada pela A.G. (Magnific 25625009), baixada em 24/12 e recortada em 3:2 (original em _originais-imagens/capas/homem-60-anos.jpg)
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Homem de cabelo grisalho abraçado pela família no aniversário, com ideias de presente para homem de 60 anos', largura: 1400, altura: 933, credito: 'Magnific' };
const post = {
  slug: SLUG, status: 'agendado', data: '2027-01-07', publicar: '2027-01-07T07:00:00-03:00',
  titulo: 'Presente para homem de 60 anos: 30 ideias para celebrar',
  titleTagCompleto: 'Presente para homem de 60 anos: 30 ideias para celebrar',
  desc: 'Presente para homem de 60 anos que já tem tudo? Opções a partir de cerca de R$ 60 para pai, marido ou amigo que viaja, recebe em casa e ama música.',
  palavraChave: KW,
  categorias: ['idade', 'genero'], cat: 'Idade', trilha: 'idade', trilhaAtual: 'Homem de 60 anos', cor: 'lavanda', pre: 'h60-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de presente para homem de 60 anos, para pai, marido, irmão ou amigo'], ['4 faixas de preço', 'de menos de R$ 100 a presentes para dividir'], ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee, com preços de 24/12/2026']],
  pouco: [[idx('B09T355RD7') - 1, 'Melhor no geral', 'A família manda fotos de longe, e a surpresa se renova.'], [idx('8543107792') - 1, 'Melhor custo', 'O mais em conta da lista e um dos que mais emocionam.'], [idx('B08W2HVRRG') - 1, 'Para a data redonda', 'Clássico, e ainda dá para gravar uma mensagem.']],
  posNemTodo: null,
  marcas: ['Sessenta anos hoje é uma idade de planos, não de poltrona', 'sessenta motivos para gostar dele'],
  links: [['presente para marido', 'presente-para-marido.html'], ['presente para chefe', 'presente-para-chefe.html'], ['presente para quem gosta de ler', 'presente-para-quem-gosta-de-ler.html'], ['presentes para homens de 30 anos', 'presentes-para-homens-30-anos.html'], ['presentes para quem gosta de cerveja', 'presentes-para-quem-gosta-de-cerveja.html'], ['presentes tecnológicos para homens', 'presentes-tecnologicos-para-homens.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(arqPost, JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'homem-60-anos'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
// fotos de cenário ficam inteiras
const FOTO = ['8543107792', 'B08DT66C7L', 'B0G1CBZHZR'];
// produtos brancos, claros ou de vidro: sem apagar 'furos' e com o branco só vazando por vãos largos
const BRANCOS = ['B0BX8XKNYK', 'B0FSH5MG9F', 'B09T355RD7', 'B0837436BH', 'B0BJ35JHXN'];
// sombras claras em volta de produtos escuros: limite mais baixo; porta-lata: sem furos (brilho do inox)
const AJUSTE = { B0CZPTP9JX: { furos: false }, B0CCBS5XFF: { limite: 185, erode: 1 }, B07Y4MNGW8: { limite: 185, erode: 1 }, B09ZKK57SC: { limite: 185, erode: 1 }, B0DGGCB94F: { limite: 200, erode: 1 }, B0FFN9YJCG: { limite: 205, erode: 0, furos: true }, B076WXPCYM: { limite: 236, erode: 0 }, B0C8JQS1DB: { limite: 215, erode: 1 }, B07QN1H9TK: { limite: 225, erode: 1 } };
fs.writeFileSync(path.join(__dirname, 'homem-60-anos-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: FOTO.includes(t[0]) ? 'foto' : 'recorte', largura: 900, cor: HEX[CORES[i % 3]], ...(BRANCOS.includes(t[0]) ? { furos: false, erode: 5, limite: 250 } : {}), ...(AJUSTE[t[0]] || {}) }))));
(async () => {
  await Promise.all(T.map(async t => {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) return;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }));
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
