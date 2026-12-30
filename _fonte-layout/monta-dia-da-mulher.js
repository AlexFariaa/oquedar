// Monta conteudo/posts/lembrancinha-dia-da-mulher/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 29/12/2026: pesquisa-dia-da-mulher-candidatos.json (30 aprovados pela A.G.; as 4 reservas ficam fora).
// A A.G. pediu o creme de mãos L'Occitane no fim da lista, nunca em primeiro.
const fs = require('fs'), path = require('path');
const SLUG = 'lembrancinha-dia-da-mulher', HOJE = '2026-12-29', KW = 'lembrancinha dia da mulher', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-dia-da-mulher-candidatos.json').map(x => [x.asin, x])), TX = require('./textos-dia-da-mulher.js');
const le = l => fs.existsSync(path.join(__dirname, `pesquisa-dia-da-mulher-${l}.js`)) ? require(`./pesquisa-dia-da-mulher-${l}.js`) : null, ML = le('ml'), SH = le('shopee');
// asin|foto|nome|tags|prós|contra|alt
const D = Object.fromEntries(`B0FFH5Z39W|caneca-literaria-clarice-lispector|Caneca literária Clarice Lispector|Canecas,Leitora|Tem frase e história;Boa para amiga e professora|Pede cuidado para não lascar|Caneca literária branca com frase de Clarice Lispector, lembrancinha Dia da Mulher
B0G4PMKXT1|rosa-eterna-em-caixa-de-presente|Rosa eterna em caixa de presente|Flores,Romântico|Não precisa de água;Já chega pronta|A caixa é voltada ao tema romântico|Rosa eterna vermelha em caixa de presente transparente
B0HTCMMZQG|caneca-de-vidro-com-coracao-3d|Caneca de vidro com coração 3D|Canecas,Colegas|Detalhe divertido;Dá para rechear|É de vidro, embale com cuidado|Caneca de vidro com coração azul em relevo no interior
B0BPTT88CM|kit-giovanna-baby-body-splash-e-sabonetes|Kit Giovanna Baby body splash e sabonetes|Perfumaria,Amigas|Cheiro que traz lembrança;Dá para dividir|Perfume bem suave|Kit Giovanna Baby azul com body splash e dois sabonetes
B0DT4TPJRH|pulseira-de-coracao-ajustavel|Pulseira de coração ajustável|Joias,Amigas|Fecho ajustável;Fácil de repetir|Peça bem fina|Pulseira prateada de coração ajustável, lembrancinha para o Dia da Mulher
B0FXXVYGH4|porta-joias-borboleta-lyor|Porta-joias borboleta LYOR|Acessórios,Mãe|Enfeita a cabeceira;Delicado|Guarda poucas peças|Porta-joias de cristal LYOR com borboleta na tampa
B00JEFIUJK|livro-minutos-de-sabedoria|Livro Minutos de sabedoria|Livros,Igreja|Mensagens curtas;Cabe na bolsa|Melhor para quem gosta de reflexão|Capa do livro Minutos de sabedoria
B0FNRV1Z13|kit-granado-glicerina-sabonetes|Kit Granado de sabonetes de glicerina|Cuidados,Trabalho|Marca querida;Agrada quase todo mundo|Perfume tradicional, sem novidade|Kit Granado com sabonetes em barra e sabonete líquido de glicerina
B0HDS63VGP|copo-termico-rosa-com-canudo|Copo térmico rosa com canudo|Canecas,Útil|Alça e canudo;Vai para todo lugar|É grande para bolsa pequena|Copo térmico rosa claro com canudo, tampa e alça
B0DJC467R6|body-splash-hello-hello-nah-cardoso|Body splash Hello Hello Nah Cardoso|Perfumaria,Jovem|Leve para usar de dia;Frasco generoso|Fragrância é gosto pessoal|Body splash Hello Hello by Nah Cardoso
B0CW3T7MBW|brinco-argola-tripla-dourada|Brinco argola tripla dourada|Joias,Colegas|Antialérgico;Visual de várias peças|Só serve para quem tem orelha furada|Brinco de argola tripla dourada
6555648805|livro-para-minha-querida-amiga|Livro Para minha querida amiga|Livros,Amizade|Vira lembrança de vocês;Muito afetivo|Precisa de tempo para preencher|Capa do livro Para minha querida amiga, um livro sobre nós
B0HHG5G4NZ|kopenhagen-lingua-de-gato-minitrufas|Kopenhagen Língua de Gato minitrufas|Chocolate,Clientes|Marca de presente;Pequeno e gostoso|Sofre com o calor|Caixa de minitrufas Kopenhagen Língua de Gato
B0FSYCY5TL|kit-2-velas-aromaticas|Kit com 2 velas aromáticas|Velas,Casa|Dá para dividir;Potes bonitos|Vela pede atenção com fogo|Duas velas aromáticas em pote de vidro com tampa de madeira
B0GGTRYN4Q|jogo-de-6-xicaras-budamix|Jogo de 6 xícaras Budamix|Canecas,Equipe|Seis mimos de uma vez;Cores alegres|São xícaras pequenas|Jogo de xícaras de porcelana coloridas Budamix, lembrancinha Dia da Mulher para a equipe
B0C51F91B9|brinco-argola-dourado-ponto-de-luz|Brinco de argola com ponto de luz|Joias,Clássico|Combina com tudo;Brilho discreto|Não é peça de ouro maciço|Brinco de argola dourado com ponto de luz
B09HD3BYWV|kit-sabonetes-giorno-bagno|Kit de sabonetes Giorno Bagno|Cuidados,Mãe|Embalagem elegante;Perfume floral|Os três têm o mesmo cheiro|Kit Giorno Bagno com sabonetes de flor de laranjeira
B0GYQ6NYPN|granado-creme-de-maos-e-colonia|Granado creme de mãos e colônia|Cuidados,Profissional|Cabe na bolsa;Perfume diferente|Estoque costuma ser curto|Kit Granado Terrapeutics com creme de mãos e colônia
B0FBSLDV6Y|kit-gloss-e-lapis-fran|Kit gloss e lápis labial Fran|Beleza,Jovem|Marca do momento;Tom fácil de usar|Cor é gosto pessoal|Kit Fran by Franciny Ehlke com gloss e lápis labial rosa
B0H2CR62M1|kit-gloss-balm-e-oleo-labial|Kit gloss, balm e óleo labial|Beleza,Amigas|Três itens em um;Dá para separar|Cor bem suave|Kit com gloss, balm e óleo labial cor de rosa
B0FXTPDFBF|trio-de-velas-italian-gelato|Trio de velas Italian Gelato|Velas,Decoração|Cheiros divertidos;Embalagem de presente|São velas pequenas|Trio de mini velas aromáticas Italian Gelato
B0GL4H337K|colar-e-brincos-ponto-de-luz|Colar e brincos ponto de luz|Joias,Mãe|Vem com caixa;Elegante|Passa do valor de lembrancinha|Conjunto de colar e brincos ponto de luz em caixa de presente
B0B61RX5WS|kit-10-saches-perfumados-via-aroma|10 sachês perfumados Via Aroma|Aromas,Quantidade|Rende dez lembranças;Cheiros variados|A entrega pode demorar mais|Sachês perfumados Via Aroma, lembrancinha Dia da Mulher em quantidade
B0FNRXHL41|lego-girassois|LEGO Girassóis|Flores,Criativo|Programa para fazer junto;Fica de enfeite|Custa mais que uma lembrança comum|Girassóis de montar LEGO
B0FKH3JXN1|kit-10-lembrancinhas-creme-e-protetor|Kit com 10 lembrancinhas de creme e protetor labial|Quantidade,Empresa|Vem com saquinho e cartão;Monta rápido|A entrega é mais demorada|Kit de lembrancinhas com creme para as mãos, protetor labial e saquinho de organza
B0F2GWLXP5|granado-terrapeutics-lavanda|Granado Terrapeutics Lavanda|Cuidados,Mãe|Ritual de descanso;Perfume calmante|Não serve para quem evita lavanda|Kit Granado Terrapeutics lavanda com manteiga e esfoliante
B00RIZHZEE|kit-spa-para-os-pes-granado-pink|Kit spa para os pés Granado Pink|Cuidados,Caprichado|Completo;Bom para quem fica em pé|Pede um tempinho para usar|Kit Granado Pink de spa para os pés
B0CBG2BPX1|difusor-de-varetas-citrico-amsterda|Difusor de varetas cítrico Amsterdã|Aromas,Chefe|Perfuma sem fogo;Visual limpo|Preço mais alto|Difusor de varetas com aroma cítrico Amsterdã
B0FWZ2LHDZ|kit-spa-com-vela-e-escalda-pes|Kit spa com vela e escalda-pés|Autocuidado,Descanso|Tudo em uma caixa;Convida a parar|Os itens são pequenos|Kit spa com vela, escalda-pés e sabonete massageador
B07JBY9NCS|creme-para-maos-loccitane-rosas|Creme para mãos L'Occitane Rosas|Cuidados,Especial|Marca desejada;Vai na bolsa|Tubo pequeno|Creme para mãos L'Occitane com perfume de rosas`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa, as categorias se alternam
const G = [
  'B0FFH5Z39W B0G4PMKXT1 B0BPTT88CM B0DT4TPJRH B00JEFIUJK B0HDS63VGP B0CW3T7MBW B0FNRV1Z13 B0HTCMMZQG B0FXXVYGH4 B0DJC467R6 6555648805',
  'B0HHG5G4NZ B0FSYCY5TL B0C51F91B9 B09HD3BYWV B0GGTRYN4Q B0FBSLDV6Y B0FXTPDFBF B0GYQ6NYPN B0H2CR62M1',
  'B0GL4H337K B0B61RX5WS B0FNRXHL41 B0F2GWLXP5 B0FKH3JXN1 B0CBG2BPX1 B00RIZHZEE B0FWZ2LHDZ B07JBY9NCS',
].map(g => g.split(' '));
const preco = a => +F[a].preco.replace(/[^0-9,]/g, '').replace(',', '.');
const T = G.flat().map(a => { const t = D[a]; if (!t || t.length !== 7 || !TX[a] || !F[a] || F[a].reserva) throw new Error('falta ' + a); return [...t, TX[a]]; });
if (T.length !== 30 || Object.keys(D).length !== 30 || new Set(G.flat()).size !== 30) throw new Error('contagem ' + T.length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 40, p <= 40 || p > 60, p <= 60][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const texto = `# Lembrancinha Dia da Mulher: 30 ideias que ela vai amar

O dia 8 de março chega e junto vem a lista: a mãe, as amigas, as colegas do trabalho, as professoras, as mulheres da igreja, as clientes que acompanham o seu negócio o ano inteiro. Dá vontade de agradar todo mundo, e aí bate a dúvida do que entregar.

A verdade é que ninguém se emociona com um brinde qualquer. Mulher percebe quando o presente foi pensado e quando foi só para cumprir tabela. Não precisa ser caro. Precisa ser bonito, gostoso de receber e ter um pouco de você junto.

Por isso esta lista de lembrancinha Dia da Mulher foge do óbvio sem graça. Tem joia delicada, perfume, flor que não murcha, chocolate de marca querida, vela, creme cheiroso, caneca e kits que viram várias lembranças de uma vez.

São 30 ideias separadas por faixa de preço. Se você precisa presentear muitas pessoas, procure os conjuntos que se dividem, como os sachês, as xícaras e os kits de beleza. Se é para uma mulher especial, vá direto às joias e aos rituais de cuidado.

Antes de escolher, pense em quem vai receber. Ela gosta de ficar em casa ou vive na rua? É vaidosa, leitora, chocólatra? Uma resposta já elimina metade das opções e deixa o presente com cara de feito para ela.

E se forem muitas, não se culpe por dar a mesma coisa para todas. Em uma equipe ou um grupo, receber igual evita comparação. O que muda é o cartão, com o nome e uma frase sincera.

Para um presente maior, com outra proposta, veja também as ideias de presente para mulheres.

## Como escolhemos cada lembrancinha

Fizemos uma pergunta simples para cada item: uma mulher ficaria feliz ao abrir isso? O que parecia brinde de evento ou material de escritório saiu da lista.

Demos preferência a marcas conhecidas e a produtos bem avaliados por quem comprou, e misturamos os estilos para servir a idades e gostos diferentes. Também pensamos em quem precisa comprar em quantidade sem estourar o orçamento.

Os preços mudam com frequência e alguns estoques são pequenos, principalmente perto da data. Se você precisa de várias unidades iguais, confira a quantidade disponível e peça com folga.

## Lembrancinha Dia da Mulher até R$ 40

A faixa dos mimos em conta, bons para amigas, colegas e professoras, ou para juntar dois em um saquinho caprichado.

${G[0].map(bloco).join('\n')}
## Mimos para o 8 de março de R$ 40 a R$ 60

Aqui o presente já ganha corpo, e vários conjuntos podem ser separados para render mais de uma lembrança.

${G[1].map(bloco).join('\n')}
## Lembrança especial para mulheres, acima de R$ 60

Para a mãe, a esposa, a chefe querida, o presente coletivo ou os kits que atendem um grupo inteiro.

${G[2].map(bloco).join('\n')}
## Qual Lembrancinha Combina com Cada Mulher?

Ainda na dúvida? Pense no lugar que ela ocupa na sua vida.

### Funcionárias e colegas de trabalho

Algo bonito, que não pareça íntimo demais:

${lista(['B0GGTRYN4Q', 'B0HTCMMZQG', 'B0HHG5G4NZ', 'B0FNRV1Z13', 'B0FKH3JXN1'])}

### Clientes

Pequenos agrados que fazem lembrar do seu atendimento com carinho:

${lista(['B0B61RX5WS', 'B0HHG5G4NZ', 'B0H2CR62M1', 'B0FSYCY5TL'])}

### Mulheres da igreja ou da comunidade

Delicadeza e uma mensagem que acompanha a semana:

${lista(['B00JEFIUJK', 'B0B61RX5WS', 'B0BPTT88CM', 'B0FKH3JXN1'])}

### Amigas

Aqui pode ter intimidade, risada e memória:

${lista(['6555648805', 'B0DT4TPJRH', 'B0FBSLDV6Y', 'B0DJC467R6', 'B0FFH5Z39W'])}

### Mãe

Para quem cuida de todo mundo e merece ser cuidada:

${lista(['B0GL4H337K', 'B0FXXVYGH4', 'B0F2GWLXP5', 'B00RIZHZEE', 'B09HD3BYWV'])}

## Vale a Pena Dar Lembrancinha no Dia da Mulher?

Vale, quando o gesto vem com respeito. O 8 de março lembra a luta por direitos, então o presente não substitui o reconhecimento no resto do ano. Ele é um jeito de dizer que você enxerga aquela pessoa.

Em empresa, evite itens que sugiram obrigação doméstica ou que falem de corpo e aparência de forma direta. Na dúvida, chocolate, caneca, vela e sabonete de marca são escolhas tranquilas. E uma frase sobre o trabalho dela vale mais que um elogio genérico.

## Como Montar uma Lembrancinha que Não Parece Brinde

Escolha uma cor só para todas as embalagens. Papel de seda, uma fita e uma etiqueta com o nome já criam unidade, mesmo que os presentes sejam diferentes.

Acrescente um detalhe vivo, como um galhinho de flor seca ou um bombom. E escreva à mão, mesmo que seja uma linha. Quando são muitas, prepare tudo alguns dias antes, com calma, para não sobrar ninguém de fora.

## Perguntas Frequentes

### O que dar de lembrancinha no Dia da Mulher?

Chocolate de marca, caneca bonita, sabonetes, velas, sachês perfumados, pulseira delicada e creme de mãos agradam a maioria. Escolha pelo jeito de quem vai receber e junte um bilhete.

### Qual lembrancinha barata para o Dia da Mulher?

A caneca literária, a rosa eterna, a pulseira de coração, o porta-joias e o livro Minutos de sabedoria ficam até cerca de R$ 40. Os conjuntos divididos saem ainda mais em conta por pessoa.

### Qual lembrancinha dar para funcionárias no Dia da Mulher?

Jogo de xícaras, chocolate, kit de sabonetes e os kits com saquinho e cartão funcionam bem, porque são iguais para todas e não são íntimos demais.

### O que dar para clientes no Dia da Mulher?

Mimos pequenos e cheirosos, como sachês, um item labial ou um chocolate, com o nome do seu negócio no cartão.

### O que dar para a mãe no Dia da Mulher?

Colar com brincos, porta-joias, um kit de cuidado para os pés ou sabonetes perfumados. Se puder, entregue pessoalmente e fique para o café.

### Lembrancinha do Dia da Mulher para igreja: o que escolher?

Livros de mensagens curtas, sachês perfumados e sabonetes costumam agradar mulheres de várias idades e permitem presentear o grupo inteiro.

### Quando comprar as lembrancinhas do Dia da Mulher?

Compre em fevereiro, principalmente se forem muitas unidades. Alguns kits demoram mais para chegar, e os estoques diminuem na primeira semana de março.

## Um Mimo Pequeno com Muito Carinho

A melhor lembrança é a que faz a mulher se sentir vista. Pode ser um chocolate na mesa de trabalho, uma flor que não murcha ou um livro com a letra de quem ama.

Se quiser continuar procurando, veja as ideias de presente para sogra, de presente barato e de chocolate para presentear. Para quem também está preparando a volta às aulas, temos a lista de lembrancinha para professores.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], f = F[a];
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
    lojas: { amazon: { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE, nota: +f.nota.replace(',', '.'), avaliacoes: +f.avaliacoes.replace(/\./g, '') }, ...(ML && ML[a] ? { ml: ML[a] } : {}), ...(SH && SH[a] ? { shopee: SH[a] } : {}) } };
});
// capa indicada pela A.G. (Magnific 413053735)
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mulher de rosa sorrindo com flores, lembrancinha Dia da Mulher', largura: 1400, altura: 933, credito: 'Magnific' };
const temCapa = fs.existsSync(path.join(raiz, capa.src));
const post = {
  slug: SLUG, status: temCapa && ML && SH ? 'agendado' : 'rascunho', data: '2027-01-18', publicar: '2027-01-18T07:00:00-03:00',
  titulo: 'Lembrancinha Dia da Mulher: 30 ideias que ela vai amar',
  titleTagCompleto: 'Lembrancinha Dia da Mulher: 30 ideias que ela vai amar',
  desc: 'Lembrancinha Dia da Mulher com cara de presente: 30 ideias, de joias e perfumes a chocolate e flores, para mãe, amigas e colegas.',
  palavraChave: KW,
  categorias: ['ocasiao', 'preco'], cat: 'Ocasião', trilha: 'ocasiao', trilhaAtual: 'Dia da Mulher', cor: 'rosa', pre: 'mulher8m-',
  capa, cartao: capa,
  fatos: [['30 ideias', 'de lembrancinha para mãe, amigas, colegas e clientes'], ['3 faixas de preço', 'até R$ 40, de R$ 40 a R$ 60 e acima de R$ 60'], ML && SH ? ['3 lojas comparadas', 'Amazon, Mercado Livre e Shopee'] : ['Preços da Amazon', 'conferidos em 29/12/2026']],
  pouco: [[idx('B0HHG5G4NZ') - 1, 'Melhor no geral', 'Chocolate de marca agrada quase toda mulher.'], [idx('B0DT4TPJRH') - 1, 'Melhor custo', 'Delicada e em conta, sem precisar saber a medida.'], [idx('B0GL4H337K') - 1, 'Presente especial', 'Joia em caixa para quem merece mais.']],
  posNemTodo: null,
  marcas: ['Mulher percebe quando o presente foi pensado', 'E escreva à mão, mesmo que seja uma linha'],
  links: [['presente para mulheres', 'presente-para-mulheres.html'], ['presente para sogra', 'presente-para-sogra.html'], ['presente barato', 'presente-barato.html'], ['chocolate para presentear', 'chocolate-para-presentear.html'], ['lembrancinha para professores', 'lembrancinha-para-professores-volta-as-aulas.html']],
  produtos,
};
for (const m of [...post.marcas, ...post.links.map(l => l[0])]) if (!texto.includes(m)) throw new Error('trecho não está no texto: ' + m);
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'dia-da-mulher'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'dia-da-mulher-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: t[0] === 'B0HDS63VGP' ? 'recorte' : 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => {
  for (const t of T) {
    const d = path.join(orig, t[1] + '.jpg'); if (fs.existsSync(d)) continue;
    const u = F[t[0]].img.replace(/\._[^/]*\.jpg$/, '._AC_SL1000_.jpg'), r = await fetch(u);
    if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status + ' ' + u);
    fs.writeFileSync(d, Buffer.from(await r.arrayBuffer()));
  }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'status', post.status, 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split(KW).length - 1);
})();
