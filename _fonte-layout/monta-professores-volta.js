// Monta conteudo/posts/lembrancinha-para-professores-volta-as-aulas/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 28/12/2026 (Playwright): pesquisa-professores-volta-candidatos.json (30 principais + reservas).
const fs = require('fs'), path = require('path');
const SLUG = 'lembrancinha-para-professores-volta-as-aulas', HOJE = '2026-12-28', KW = 'lembrancinha para professores volta às aulas', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-professores-volta-candidatos.json').map(x => [x.asin, x])), TX = require('./textos-professores-volta.js');
// lojas.ml e lojas.shopee por ASIN, quando a pesquisa existir
const le = l => fs.existsSync(path.join(__dirname, `pesquisa-professores-volta-${l}.js`)) ? require(`./pesquisa-professores-volta-${l}.js`) : null, ML = le('ml'), SH = le('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B0F8KD3YGQ|caixa-com-8-sabonetes-phebo|Caixa com 8 sabonetes Phebo|Para dividir,Banho|Rende várias lembranças;Marca querida|Precisa separar e embrulhar|Caixa Phebo com oito sabonetes coloridos para dividir em lembrancinhas
B07QNZK1T9|caneca-wolff-com-infusor-e-tampa|Caneca Wolff com infusor e tampa|Chá,Delicada|Já vem com infusor;Visual de presente|Lavar com cuidado|Caneca de porcelana Wolff Birds com infusor e tampa
B0DKQXSHJT|canecas-de-vidro-lyor-saiba-florir|Canecas de vidro LYOR “Saiba Florir”|Café,Para dividir|Vêm duas;Frase bonita|Vidro pede cuidado|Duas canecas de vidro LYOR com a frase Saiba Florir, lembrancinha para professores
8543102723|livro-pais-brilhantes-professores-fascinantes|Livro Pais brilhantes, professores fascinantes|Leitura,Inspiração|Fala da profissão;Cabe dedicatória|Quem já leu pode repetir|Capa do livro Pais brilhantes, professores fascinantes, de Augusto Cury
B0GYQBRQTM|kit-granado-terrapeutics-maos-e-colonia|Kit Granado Terrapeutics para as mãos|Cuidado,Marca|Creme e colônia;Cabe na bolsa|Poucas unidades no estoque|Kit Granado Terrapeutics com creme de mãos e colônia
B0DNTYZ1P4|porta-canetas-gato|Porta-canetas de gato|Mesa,Fofo|Fica na mesa o ano todo;Divertido|Cabe pouca coisa|Porta-canetas preto em formato de gato para mesa de professor
B091FZJZLQ|bolsa-termica-jacki-design|Bolsa térmica Jacki Design|Almoço,Útil|Dois andares;Bonita para o dia a dia|Só serve a quem leva lanche|Bolsa térmica rosa Jacki Design com dois compartimentos
B08HDF7MCF|caneca-lagrimas-dos-meus-alunos|Caneca “Lágrimas dos meus alunos”|Humor,Café|Arranca risada;Em conta|Não combina com todo mundo|Caneca branca com a frase Lágrimas dos meus alunos, mentira é café
B0CSVQ1WH8|caderneta-capa-dura-com-elastico|Caderneta de capa dura com elástico|Papelaria,Anotações|Barata;Resiste na bolsa|Presente simples sozinho|Caderneta de capa dura marrom com elástico, lembrancinha para professor
B0BPTKYF7Z|kit-giovanna-baby-com-necessaire|Kit Giovanna Baby com nécessaire|Banho,Pronto para dar|Vem montado;Nécessaire reutilizável|Perfume infantil não agrada a todos|Nécessaire Giovanna Baby com loção e sabonetes
B0DF2SCN6S|kit-12-cremes-para-as-maos|12 cremes para as mãos|Para dividir,Equipe toda|Doze de uma vez;Saquinhos inclusos|Etiquetas podem vir em inglês|Kit com 12 cremes para as mãos para presentear vários professores
B0DTT2ZMRN|copo-termico-com-canudo|Copo térmico com canudo|Água,Útil|Água sempre por perto;Tem tampa|Marque o nome|Copo térmico com tampa e canudo para professora
B09T3SV9W8|planner-semanal-permanente-cicero|Planner semanal permanente Cicero|Planejamento,Papelaria|Sem data para vencer;Capa bonita|Para quem gosta de papel|Planner semanal permanente Cicero de capa marrom
B0G8QZ7GB8|porta-cracha-retratil-capivara|Porta-crachá retrátil de capivara|Escola,Fofo|Usa todo dia;Barato|Só faz sentido com crachá|Porta-crachá retrátil de capivara com cordão
B0DD8SP4X7|mini-necessaire-oceane-crystal-case|Mini nécessaire Océane|Bolsa,Marca|Leve e bonita;Dá para ver o que tem dentro|É bem pequena|Mini nécessaire Océane nude com janela transparente
B0BPR41DC2|difusor-de-ambiente-com-pingente|Difusor de ambiente com pingente|Casa,Perfume|Já decora;Visual elegante|Perfume é gosto pessoal|Difusor de ambiente branco com varetas e pingente prateado
B079T3663G|porta-retrato-wolff-aco-e-bambu|Porta-retrato Wolff prateado|Casa,Memória|Delicado;Guarda a foto da turma|A foto é por sua conta|Porta-retrato Wolff prateado para foto da turma
B0HL76VMSX|kit-boticario-pessegura|Kit O Boticário Pessegura|Cuidado,Marca|Vem em caixa;Marca conhecida|Poucas unidades no estoque|Kit O Boticário Pessegura com body splash e creme de mãos
B08WLKJ48S|xicaras-de-cristal-wolff-com-pires-coracao|4 xícaras Wolff com pires de coração|Café,Para dividir|Dá para dividir em quatro;Delicadas|Frágeis no transporte|Quatro xícaras de cristal Wolff com pires de coração
B07FFKS5KH|kit-banho-cha-branco-e-gengibre|Kit de banho chá branco e gengibre|Autocuidado,Caprichado|Caixa de madeira;Kit completo|Melhor dividido entre famílias|Kit de banho chá branco e gengibre em caixa de madeira
B0CFST9GMH|luminaria-bola-de-cristal-3d|Luminária bola de cristal 3D|Mesa,Diferente|Efeito bonito;Em conta|Ilumina pouco|Luminária bola de cristal com galáxia e base de madeira
B0DYL3JXQY|velas-aromaticas-baunilha-e-lavanda|2 velas de baunilha e lavanda|Casa,Descanso|Vêm duas;Dá para separar|Não é para acender na escola|Duas velas aromáticas de baunilha e lavanda
B0G66LKNCJ|estojo-de-tecido-com-ziper|Estojo de tecido com zíper|Material,Útil|Bolso externo;Leve|Poucas unidades no estoque|Estojo de tecido verde com zíper para material do professor
B09JLJGDNH|kit-fiorucci-sabonete-e-locao|Kit Fiorucci sabonete e loção|Banho,Em conta|Parece presente;Dupla que combina|Perfume marcante|Kit Fiorucci com sabonete líquido e loção de maracujá
B0CJPQ6K77|marcadores-de-pagina-com-animais|5 marcadores de página com animais|Leitura,Para dividir|Dá para separar;Com ímã|Entrega mais demorada|Cinco marcadores de página com animais e livros
B0DFGFPNJL|kit-presente-para-4-professores|Kit para 4 professores|Para dividir,Equipe toda|Quatro presentes iguais;Símbolo de maçã|Textos em inglês|Kit com nécessaires, canetas, blocos e marcadores para quatro professores
B0D12L74P8|porta-joias-songmics-2-camadas|Porta-joias SONGMICS|Pessoal,Organização|Compacto;Duas camadas|Presente mais pessoal|Porta-joias rosa SONGMICS de duas camadas
B0FNQZC41Q|kit-granado-glicerina-rosa|Kit Granado de glicerina|Banho,Clássico|Suave;Marca tradicional|Sem muita novidade|Kit Granado de glicerina rosa com sabonetes em barra e líquido
B098ZK78ZX|caneca-termica-contigo-street|Caneca térmica Contigo Street|Café,Marca|Segura a temperatura;Tem tampa|Custa mais que caneca comum|Caneca térmica Contigo Street rosa com alça
B08J8H9TKW|organizador-de-mesa-acrimet|Organizador de mesa Acrimet|Mesa,Coletivo|Vários espaços;Discreto|Visual simples|Organizador de mesa preto Acrimet com porta-canetas`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  'B0F8KD3YGQ B0CSVQ1WH8 B0DKQXSHJT B0CFST9GMH B0BPTKYF7Z B0DNTYZ1P4 B0DTT2ZMRN B079T3663G B0CJPQ6K77 B0FNQZC41Q B0G8QZ7GB8 B08HDF7MCF B09JLJGDNH B0G66LKNCJ',
  '8543102723 B08WLKJ48S B091FZJZLQ B0BPR41DC2 B08J8H9TKW B0DD8SP4X7 B098ZK78ZX B0DYL3JXQY',
  'B07QNZK1T9 B0DF2SCN6S B09T3SV9W8 B0GYQBRQTM B0D12L74P8 B0HL76VMSX B0DFGFPNJL B07FFKS5KH',
].map(g => g.split(' '));
const preco = a => F[a].preco;
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a]) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 40, p <= 40 || p > 60, p <= 60][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Lembrancinha para professores volta às aulas: 30 ideias

As mochilas estão prontas, o uniforme passou e, de repente, você lembra que seria gostoso receber os professores com um carinho. Começo de ano é quando a turma e a escola ainda estão se conhecendo, e um mimo simples abre a conversa de um jeito bonito.

Não precisa ser caro. Precisa ser útil, bem apresentado e, se possível, chegar para todo mundo sem pesar no bolso: a professora principal, o professor de educação física, a auxiliar e quem cuida da secretaria.

Por isso esta lista mistura mimos individuais com kits que se dividem. Tem sabonete que vira oito lembrancinhas, caneca, caderneta, porta-canetas, planner e alguns presentes mais caprichados para a turma juntar.

São 30 ideias de lembrancinha para professores volta às aulas, separadas por faixa de preço. Se a lista de nomes é grande, comece pelos itens para dividir. Se é uma pessoa especial, olhe a última parte.

Um detalhe que vale mais que qualquer embrulho: um bilhete escrito à mão, com um desenho da criança. Professores costumam guardar esses papéis por anos.

Para o presente de fim de ano, com outra proposta, veja também as ideias de presente para professor.

## Como escolhemos cada lembrancinha

Procuramos coisas que professor realmente usa ou gosta de receber, com cara de presente. Deixamos de fora enfeite de festa, kit de montar em papel e brinde para aluno.

Demos preferência a itens bem avaliados e a marcas conhecidas, e misturamos os estilos: papelaria, café e água, cuidado pessoal, casa e mesa de trabalho. Também pensamos em quem tem muita gente para presentear.

Preços mudam bastante perto do começo das aulas, e o estoque de alguns itens é pequeno. Se você precisa de várias unidades iguais, confira a quantidade antes e peça com folga.

Vale também perguntar à escola se há alguma regra sobre presentes.

## Lembrancinha para professores volta às aulas até R$ 40

A faixa das lembrancinhas em conta, boas para repetir entre vários professores ou juntar duas num saquinho.

${G[0].map(bloco).join('\n')}
## Mimos para professores de R$ 40 a R$ 60

Um degrau acima, para quando o presente vai para poucas pessoas e a ideia é caprichar um pouco mais.

${G[1].map(bloco).join('\n')}
## Presentes especiais e kits para a turma dividir, acima de R$ 60

Aqui entram os presentes para a professora principal, pagos por algumas famílias juntas, e os conjuntos que atendem várias pessoas.

${G[2].map(bloco).join('\n')}
## Qual Lembrancinha Combina com Cada Professor?

Se você ainda não conhece bem a escola, pense na rotina de quem vai receber.

### Muitos professores para presentear

Quando a lista de nomes é comprida, vá de conjunto que se divide:

${lista(['B0F8KD3YGQ', 'B0DF2SCN6S', 'B08WLKJ48S', 'B0DFGFPNJL', 'B0CJPQ6K77'])}

### Professora de educação infantil

Para quem passa o dia agachada, abraçando e lavando as mãos:

${lista(['B0BPTKYF7Z', 'B0GYQBRQTM', 'B0DTT2ZMRN', 'B0G8QZ7GB8'])}

### Quem vive planejando aula

Para a mesa cheia de papel e caneta colorida:

${lista(['B0CSVQ1WH8', 'B09T3SV9W8', 'B08J8H9TKW', 'B0G66LKNCJ'])}

### Quem não vive sem café

Para o intervalo render um pouco mais:

${lista(['B08HDF7MCF', 'B098ZK78ZX', 'B0DKQXSHJT', 'B07QNZK1T9'])}

## Vale a Pena Dar Lembrancinha no Começo do Ano?

Vale, e costuma ser bem recebida justamente porque quase ninguém espera. O mimo de volta às aulas não é agradecimento pelo ano, é um "seja bem-vindo, estamos juntos".

Só não transforme em obrigação. Um cartão feito pela criança já cumpre o papel, e o presente é um extra para quando couber no orçamento.

## Como Embrulhar Várias Lembrancinhas

Compre um rolo de papel kraft, uma fita e etiquetas. Todo mundo recebe o mesmo visual, o que evita comparação e deixa a mesa da entrega bonita.

Deixe a criança carimbar ou desenhar no papel. Escreva o nome de cada professor na etiqueta antes de sair de casa, para não se confundir na porta da escola.

## Perguntas Frequentes

### O que dar de lembrancinha para professores na volta às aulas?

Caderneta, caneca, porta-canetas, sabonetes, creme para as mãos, copo com canudo e marcadores de página são escolhas úteis e que agradam perfis diferentes.

### Qual lembrancinha barata para professor?

Caderneta, porta-crachá, luminária pequena, estojo e um sabonete de uma caixa dividida ficam entre as opções mais em conta.

### O que dar para vários professores gastando pouco?

Kits que se separam resolvem bem: caixa de sabonetes, conjunto de cremes para as mãos, marcadores de página e jogo de xícaras.

### O que escrever no cartão para o professor no início do ano?

Algo curto e verdadeiro: "Que seja um ano leve e cheio de boas descobertas. Conte com a nossa família." Se a criança puder assinar, melhor ainda.

### Posso dar o mesmo presente para professor e professora?

Pode. Prefira itens neutros, como caderneta, copo, organizador de mesa, livro ou xícaras, que funcionam para qualquer pessoa.

### Quando entregar a lembrancinha?

Na primeira ou na segunda semana de aula. No primeiro dia a correria é grande, então alguns dias depois também é um ótimo momento.

### Qual a diferença entre a lembrancinha de volta às aulas e o presente de fim de ano?

A primeira é um mimo de boas-vindas, pequeno e prático. O presente de fim de ano agradece a caminhada toda e costuma ser mais caprichado.

## Um Começo de Ano com Carinho

No fim, o que fica é a sensação de ter sido lembrado. Escolha o que cabe no seu orçamento, junte um bilhete e entregue com um sorriso.

Se quiser outras ideias, há a lista de presente barato, as sugestões de presente para quem gosta de ler e de amigo secreto criativo.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], f = F[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
    lojas: { amazon: { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: f.nota, avaliacoes: f.avaliacoes }, ...(ML && ML[a] ? { ml: ML[a] } : {}), ...(SH && SH[a] ? { shopee: SH[a] } : {}) } };
});
// capa indicada pela A.G. (Magnific), recortada em 3:2 com extras/capa.js
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mulher de óculos acompanha a leitura de uma menina, cena de volta às aulas com a professora', largura: 1400, altura: 933, credito: 'Magnific' };
const temCapa = fs.existsSync(path.join(raiz, capa.src));
const barato = Math.min(...produtos.map(p => p.lojas.amazon.preco)).toFixed(2).replace('.', ',');
const post = {
  slug: SLUG, status: temCapa && ML && SH ? 'agendado' : 'rascunho', data: '2027-01-11', publicar: '2027-01-11T07:00:00-03:00',
  titulo: 'Lembrancinha para professores volta às aulas: 30 ideias',
  titleTagCompleto: 'Lembrancinha para professores volta às aulas: 30 ideias',
  desc: `Lembrancinha para professores volta às aulas: 30 mimos úteis e bonitos, com kits para presentear a equipe toda, a partir de R$ ${barato}.`,
  palavraChave: KW,
  categorias: ['profissao', 'ocasiao', 'preco'], cat: 'Profissão', trilha: 'profissao', trilhaAtual: 'Professor', cor: 'pessego', pre: 'vol-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de mimos para professores e professoras'], ['3 faixas de preço', 'até R$ 40, de R$ 40 a R$ 60 e acima de R$ 60'], ML && SH ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 28/12/2026']],
  pouco: [[idx('B0F8KD3YGQ') - 1, 'Melhor para dividir', 'Uma caixa vira oito lembrancinhas.'], [idx('B0CSVQ1WH8') - 1, 'Melhor custo', 'Caderneta útil e em conta.'], [idx('B07QNZK1T9') - 1, 'Mais caprichado', 'Caneca com infusor para o chá do intervalo.']],
  posNemTodo: null,
  marcas: ['um bilhete escrito à mão, com um desenho da criança', 'Só não transforme em obrigação'],
  links: [['ideias de presente para professor', 'presente-para-professor.html'], ['lista de presente barato', 'presente-barato.html'], ['presente para quem gosta de ler', 'presente-para-quem-gosta-de-ler.html'], ['amigo secreto criativo', 'presente-para-amigo-secreto-criativo.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'professores-volta'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
// fotos de cenário ficam inteiras; ajustes de recorte por ASIN depois de conferir
const AJUSTE = { B079T3663G: { modo: 'foto' }, B07QNZK1T9: { modo: 'foto' }, B08HDF7MCF: { modo: 'foto' }, B08WLKJ48S: { modo: 'foto' } };
fs.writeFileSync(path.join(__dirname, 'professores-volta-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]], ...(AJUSTE[t[0]] || {}) }))));
(async () => {
  for (const t of T) {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) continue;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
