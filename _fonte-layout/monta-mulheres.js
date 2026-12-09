// Monta conteudo/posts/presente-para-mulheres/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 09/12/2026 (Playwright): pesquisa-mulheres-fichas.json {asin:{p,r,v,i}}.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-mulheres', HOJE = '2026-12-09', raiz = path.join(__dirname, '..');
const F = require('./pesquisa-mulheres-fichas.json'), TX = require('./textos-mulheres.js');
// asin|foto|nome|tags|prós|contra|alt
const D = `B0BRR5LRT3|eachy-bolsa-cosmeticos|Bolsa de cosméticos Eachy|Maquiagem,Dia a dia|Cabe a maquiagem toda;Uso diário|Nota 4,0, mais baixa que a média|Bolsa de cosméticos Eachy para maquiagem
B0BPMQKXQB|wolff-garrafa-termica-branca-500ml|Garrafa térmica Wolff branca 500 ml|Rotina,Hidratação|Aço inox de parede dupla;Visual minimalista|Menor que a versão de 650 ml|Garrafa térmica Wolff de aço inox branca com parede dupla de 500 ml, presente para mulheres
B0C9CBKYMR|songmics-caixa-joias-viagem|Caixa de joias Songmics compacta|Joias,Organização|Duas camadas;Cabe na bolsa|Cabe poucas peças grandes|Caixa de joias Songmics de duas camadas, compacta para viagem
B0D8ZXDG89|espelho-maquiagem-led-touch|Espelho de maquiagem com LED touch|Maquiagem,Skincare|Luz ajustável;Recarga por USB|Poucas avaliações ainda|Espelho de maquiagem de mesa com borda de LED touch e recarga USB
B0F66M8RTM|lomiss-brinco-estrela-zirconia|Brincos de estrela com zircônia Lomiss|Joia,Acessório|Aço cirúrgico;Desenho delicado|Peça pequena e discreta|Brincos femininos de estrela com zircônia em aço cirúrgico da Lomiss
B07X1TPTHL|labotrat-bombas-banho-lua|Kit de bombas de banho Labotrat|Banho,Descanso|Cinco peças;Tamanho de viagem|Poucas avaliações ainda|Kit de cinco bombas de banho Labotrat para banho de lua
B0DG4RF38Q|santo-estillo-argolas-aco|Argolas de aço inoxidável Santo Estillo|Joia,Antialérgico|Primeiro e segundo furo;Antialérgico|Confira o diâmetro das argolas|Conjunto de argolas de aço inoxidável antialérgico Santo Estillo para primeiro e segundo furo
B084KSH5PR|willibags-kit-bolsa-necessaire|Kit bolsa sacola e necessaire Willibags|Bolsa,Dia a dia|Bolsa e necessaire juntas;Mais de 4 mil avaliações|Visual simples|Kit bolsa feminina tipo sacola com necessaire Willibags, presente barato para mulheres
B098N7JNRD|dakota-robe-microfibra-renda|Robe de microfibra com renda Dakota|Conforto,Casa|Microfibra leve;Detalhe de renda|Confira a tabela de tamanhos|Robe feminino de microfibra com detalhe de renda Dakota, presente para ela
B08KFQBGKB|giorno-difusor-flor-de-laranjeira|Difusor de varetas Giorno flor de laranjeira|Casa,Aromas|150 ml;Sem tomada nem fogo|Fragrância é gosto pessoal|Difusor de ambiente de varetas Giorno Casa com fragrância flor de laranjeira de 150 ml
B0F6NVZVZZ|organizador-maquiagem-2-gavetas|Organizador de maquiagem com 2 gavetas|Organização,Penteadeira|Duas gavetas fundas;Sete divisórias|Pode ficar grande em penteadeira pequena|Organizador de maquiagem e joias com duas gavetas e sete divisórias
B098ZK78ZX|contigo-caneca-termica-street-rose|Caneca térmica Contigo Street Rose 414 ml|Rotina,Marca|Isolamento a vácuo;Cor rosé|Já aparece em outro post do site|Caneca térmica de aço inox Contigo Street Rose de 414 ml
B0BPYQC7BR|lyor-garrafa-termica-explorer-rosa|Garrafa térmica LYOR Explorer rosa 650 ml|Rotina,Hidratação|Gelada por até 24 horas;Mais de 2.500 avaliações|Grande para bolsas pequenas|Garrafa térmica de aço inox LYOR Explorer rosa de 650 ml
B0HJ8YDNHS|umidificador-difusor-700ml|Umidificador e difusor de aromas 700 ml|Casa,Bem-estar|LED em 7 cores;Bivolt|Poucas avaliações ainda|Umidificador de ar e difusor de aromas ultrassônico de 700 ml com LED
B0HFTLDYBJ|planner-diario-leitura-acotar|Planner diário de leitura Corte de Espinhos e Rosas|Livro,Leitura|Capa dura;Marcador magnético|Poucas avaliações ainda|Planner diário de leitura Corte de Espinhos e Rosas com capa dura e marcador magnético
B0DYL3JXQY|kit-2-velas-vanilla-lavanda|Kit com 2 velas aromáticas vanilla e lavanda|Vela,Casa|Duas fragrâncias;36 horas cada|Fragrância é gosto pessoal|Kit com duas velas aromáticas de vanilla e lavanda de 100 g
B0F8D7PCJY|kit-skincare-rosa-mosqueta|Kit skincare rosa mosqueta com 4 itens|Skincare,Mimo|Quatro itens, 330 ml;Para pele seca e sensível|Cada pele reage de um jeito|Kit skincare com sabonete, esfoliante, gel hidratante e sérum de rosa mosqueta
B0D7K1ZRJB|kit-skincare-vitamina-c|Kit skincare vitamina C com 4 itens|Skincare,Mimo|Rotina completa;Todos os tipos de pele|Cada pele reage de um jeito|Kit skincare de vitamina C com sabonete, esfoliante, gel hidratante e sérum clareador
B0CX272JR3|oceane-necessaire-rosa-daily|Nécessaire Océane Rosa Daily Makeup|Maquiagem,Dia a dia|Neoprene resistente;Fácil de limpar|Tamanho médio, 13 x 20 cm|Nécessaire rosa Océane Daily Makeup revestida em neoprene
B07FFKS5KH|kit-banho-diario-cha-branco-gengibre|Kit Banho Diário chá branco e gengibre|Banho,Presente pronto|Caixa de madeira;Nota 4,9|Já aparece em outros posts do site|Kit Banho Diário chá branco e gengibre com caixa de madeira, sabonetes e loção, presente para mulheres
B0FN6T17M2|romantic-crown-bolsa-ombro|Bolsa pequena de ombro Romantic Crown|Bolsa,Dia a dia|Transversal;Material impermeável|Cabe só o essencial|Bolsa feminina pequena de ombro transversal Romantic Crown em couro impermeável, presente para mulheres
B0CBQP363Z|la-rive-her-choice-100ml|Perfume La Rive Her Choice 100 ml|Perfume,Floral|100 ml;Fragrância floral|Cheiro é gosto pessoal|Perfume feminino La Rive Her Choice eau de parfum de 100 ml
B00OWU2WQO|la-rive-cute-woman-100ml|Perfume La Rive Cuté Woman 100 ml|Perfume,Doce|100 ml;Aroma doce e divertido|Cheiro é gosto pessoal|Perfume feminino La Rive Cuté Woman eau de parfum de 100 ml
B07SSMCRCM|granado-terrapeutics-mandarina-sandalo|Colônia Granado Terrapeutics mandarina e sândalo|Colônia,Marca|230 ml;Marca tradicional|Colônia é mais leve que perfume|Colônia Granado Terrapeutics de mandarina e sândalo de 230 ml
B0HC32R94X|chenxiaohong-bolsa-tote-puffer|Bolsa tote puffer com alça transversal|Bolsa,Tendência|Grande e leve;Alça transversal|Poucas avaliações ainda|Bolsa feminina tote puffer leve e grande com alça transversal
B08DS5873T|willibags-bolsa-lorena|Bolsa Lorena Willibags com alça removível|Bolsa,Dia a dia|Alça removível e regulável;Mais de mil avaliações|Nota 4,3|Bolsa feminina Lorena Willibags com alça removível e regulável
B0GX7KDVMD|kit-massageador-facial-gua-sha|Kit massageador facial LED com gua sha|Skincare,Beleza|LED em 7 cores;Rolo de jade incluso|Poucas avaliações ainda|Kit massageador facial com LED e rolo de jade gua sha
B0HPY4WQSR|kit-2-canecas-vidro-rosa-3d|Kit de 2 canecas de vidro com rosa 3D|Casa,Chá|Duas canecas de 350 ml;Visual romântico|Sem avaliações ainda|Kit com duas canecas de vidro borossilicato com rosa 3D de 350 ml, presente para mulheres
B07BLYX4S6|lavenderi-pijama-cetim|Pijama de cetim Lavenderi manga curta|Conforto,Casa|Cetim macio;Caimento clássico|Confira a tabela de tamanhos|Pijama feminino de cetim manga curta Lavenderi
B01DVTFRTA|nine-west-relogio-feminino|Relógio feminino Nine West com pulseira|Acessório,Marca|Marca conhecida;Mais de 3.600 avaliações|Confira o tamanho da pulseira|Relógio feminino Nine West com pulseira
B071VCX893|gabriela-sabatini-edt-60ml|Perfume Gabriela Sabatini 60 ml|Perfume,Clássico|Clássico conhecido;Mais de 8 mil avaliações|Cheiro é gosto pessoal|Perfume Gabriela Sabatini eau de toilette de 60 ml
B0D9QTXVN5|ny-threads-pijama-cetim|Pijama de cetim NY Threads com botões e short|Conforto,Casa|Duas peças;Acabamento elegante|Confira a tabela de tamanhos|Conjunto de pijama feminino de cetim NY Threads com botões e short
B0BRSP1LY2|bestshe-lenco-seda-floral|Lenço de seda floral Bestshe|Acessório,Moda|Tecido acetinado;Mais de 600 avaliações|Estampa é gosto pessoal|Lenço longo feminino acetinado floral Bestshe
B0BHRN1LXD|minerva-vela-baunilha-150g|Vela aromática Minerva baunilha 150 g|Vela,Casa|Pote de vidro reutilizável;Aroma de baunilha|Fragrância é gosto pessoal|Vela aromática Minerva de baunilha de 150 g em pote de vidro
B0FN43VPDX|diario-viagem-couro-vintage-a6|Diário de viagem vintage em couro PU A6|Escrita,Viagem|Folhas soltas;Formato A6|Capa em couro sintético|Diário de viagem vintage A6 em couro PU com folhas soltas
B0HK25XMBR|kit-hidratacao-corporal-inverno|Kit de hidratação corporal de inverno|Corpo,Pele seca|Dois produtos;Toque seco|Poucas avaliações ainda|Kit de hidratação corporal para pele seca com 454 g e 500 ml
B0F4Q2QQLL|idea-velas-spa-day-210g|Vela aromática Spa Day Idea Velas 210 g|Vela,Relaxar|Cera vegana;Cerca de 40 h de queima|Poucas avaliações ainda|Vela aromática Spa Day Idea Velas de 210 g com cera vegana
B0FVYG87GG|kit-spa-faixa-prendedor-pulseiras|Kit spa com faixa, prendedor e pulseiras|Skincare,Mimo|Lã coral e algodão;Tamanho ajustável|Poucas avaliações ainda|Kit spa de skincare com faixa de cabelo, prendedor, arco e pulseiras antirrespingo
B0DBHTP4NM|xiaomi-redmi-buds-6-play|Fone Xiaomi Redmi Buds 6 Play|Tecnologia,Música|Bateria de até 36 horas;Redução de ruído|Fone intra-auricular não serve para todos|Fone Bluetooth Xiaomi Redmi Buds 6 Play`.split('\n').map(l => l.split('|'));
const num = require('./num-preco.js');
const dec = s => +String(s).split('.').join('').replace(/[^0-9,]/g, '').replace(',', '.');
const PRECO = { B0HC32R94X: 90, B08DS5873T: 69.9, B0BRR5LRT3: 24.4 };
const preco = a => PRECO[a] || dec(F[a].p);
const T = D.map(t => { if (!TX[t[0]]) throw new Error('sem texto ' + t[0]); t[7] = TX[t[0]]; return t; });
if (T.length !== 39) throw new Error('contagem ' + T.length);
T.sort((x, y) => preco(x[0]) - preco(y[0]));
const nota = a => F[a].r ? +F[a].r.replace(',', '.') : null, aval = a => +String(F[a].v || '0').replace(/[^0-9]/g, '');
const idx = a => T.findIndex(t => t[0] === a) + 1;
const bloco = (t, i) => `### ${i + 1}. ${t[2]}\n\n${t[7].split('¶').join('\n\n')}\n`;
const g1 = T.filter(t => preco(t[0]) <= 60), g2 = T.filter(t => preco(t[0]) > 60);
const lista = arr => arr.map(a => { if (!idx(a)) throw new Error('perfil: ' + a); return '- ' + T[idx(a) - 1][2]; }).join('\n');
const intro = `# Presente para mulheres: 39 ideias até R$ 100 para o Natal

Se você está procurando um presente para mulheres que seja bonito, útil e caiba no bolso, este guia foi feito para você. Dezembro chegou, e com ele a lista de pessoas para lembrar: a mãe, a amiga de anos, a irmã, a sogra, a colega do amigo secreto. E quase sempre a dúvida é a mesma: o que dar sem gastar demais?

A boa notícia é que dá para presentear bem gastando pouco. Um perfume cheiroso, uma vela aromática, uma bolsa bonita, um kit de skincare ou um pijama macio podem emocionar tanto quanto um presente caro, desde que sejam escolhidos com atenção. Mulher percebe quando alguém pensou nela.

Por isso reunimos 39 ideias de presente para mulheres, todas até R$ 100, entre beleza, perfumes, joias, bolsas, itens para a casa e mimos para o dia a dia. São presentes baratos para mulheres de todas as idades: mãe, amiga, irmã, namorada, sogra, colega de trabalho.

As ideias estão separadas por faixa de preço, do mais em conta ao mais caro, para você ir direto ao que cabe no seu orçamento. Se estiver com pressa, pule para a parte dos perfis, mais abaixo, e escolha pelo jeito de quem vai receber.

## Como escolhemos estes presentes para mulheres

Quando alguém procura um presente feminino barato, aparecem milhares de opções, e muitas parecem genéricas. Para esta lista, olhamos para itens que já têm cara de presente, de marcas conhecidas ou bem avaliados por quem comprou, e que cabem em até R$ 100.

Misturamos estilos de propósito. Tem opção para quem gosta de se cuidar, de casa cheirosa, de joias delicadas, de moda e de tecnologia. Também avisamos quando um item tem poucas avaliações ou uma nota mais baixa, porque dar um presente certeiro depende de saber o que esperar.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente para mulheres até R$ 60

Aqui estão as lembranças mais em conta. São ótimas para amigo secreto, para colegas de trabalho e para quem você não quer deixar de fora no Natal. Presente para mulheres até R$ 60 também funciona como complemento, para montar uma cesta com dois ou três itens.

${g1.map((t, i) => bloco(t, i)).join('\n')}
## Presente para mulheres de R$ 60 a R$ 100

Com um pouco mais de orçamento, entram perfumes, kits de pele, bolsas, pijamas e acessórios com cara de mais caro. Ainda assim, nada passa de R$ 100.

${g2.map((t, i) => bloco(t, g1.length + i)).join('\n')}
## Qual Presente Combina Mais com Cada Mulher?

Se você ainda está em dúvida, uma boa forma de escolher é pensar no jeito de quem vai receber. O presente certo costuma ser aquele que combina com a rotina e com o gosto da pessoa.

### Para quem gosta de se cuidar

Skincare, banho e maquiagem são presentes que a pessoa usa e lembra de você a cada vez. Boas opções para mãe, amiga e irmã:

${lista(['B0D7K1ZRJB', 'B0F8D7PCJY', 'B0HK25XMBR', 'B07X1TPTHL', 'B0GX7KDVMD', 'B0FVYG87GG', 'B0D8ZXDG89'])}

### Para quem ama perfume e casa cheirosa

Cheirinho gostoso é um presente que quase sempre agrada. Como cheiro é pessoal, vale escolher aromas mais suaves e clássicos:

${lista(['B0CBQP363Z', 'B00OWU2WQO', 'B07SSMCRCM', 'B071VCX893', 'B0DYL3JXQY', 'B0BHRN1LXD', 'B08KFQBGKB', 'B0F4Q2QQLL'])}

### Para quem vive de bolsa e de rotina corrida

Para mulheres que passam o dia na rua, praticidade vale ouro. Estas ideias ajudam no dia a dia:

${lista(['B0FN6T17M2', 'B0HC32R94X', 'B08DS5873T', 'B084KSH5PR', 'B0CX272JR3', 'B0BRR5LRT3', 'B0BPYQC7BR', 'B0BPMQKXQB', 'B098ZK78ZX', 'B0DBHTP4NM'])}

### Para quem gosta de joias e acessórios

Um acessório delicado é um presente que vira lembrança. Para quem gosta de se arrumar, vale olhar para:

${lista(['B0F66M8RTM', 'B0DG4RF38Q', 'B0C9CBKYMR', 'B0BRSP1LY2', 'B01DVTFRTA'])}

### Para quem gosta de ficar em casa e descansar

Para quem curte um fim de semana tranquilo, de pijama e com uma xícara quente na mão, estas ideias funcionam bem:

${lista(['B07BLYX4S6', 'B0D9QTXVN5', 'B098N7JNRD', 'B0HJ8YDNHS', 'B0HPY4WQSR', 'B07FFKS5KH'])}

### Para quem ama ler, escrever e organizar

Para a amiga que vive de livros, listas e cadernos, escolha algo que combine com esse jeito:

${lista(['B0FN43VPDX', 'B0HFTLDYBJ', 'B0F6NVZVZZ'])}

## Vale a Pena Dar um Presente Barato para Mulheres?

Essa dúvida aparece principalmente perto do Natal, quando o orçamento já está apertado. A verdade é que o valor do presente quase nunca é o que a pessoa lembra. O que fica é a sensação de que alguém pensou nela.

Um presente para mulheres bem escolhido e bem apresentado pode ser muito mais marcante do que um caro entregue sem cuidado. Quando ele conversa com o gosto de quem recebe, o preço fica em segundo plano.

Em amigo secreto, o valor combinado costuma ser baixo, e escolher dentro do limite é o que se espera. Nesse caso, o capricho no embrulho faz toda a diferença.

## Como Embrulhar um Presente Feminino com Cuidado

Pequenos detalhes mudam tudo. Um papel bem dobrado, um laço de fita e um bilhete escrito à mão fazem um item de R$ 30 parecer muito mais caro.

Se puder, junte dois itens baratos: uma vela com um sabonete, uma caneca com um chá, um caderno com uma caneta bonita. A soma continua barata e o presente ganha cara de cesta.

Outra dica é escrever uma dedicatória curta. Ela transforma qualquer lembrança em algo só seu.

## Perguntas Frequentes

### O que dar de presente para mulheres?

Perfumes, kits de skincare, velas aromáticas, bolsas, pijamas e acessórios costumam ser as saídas mais fáceis. São bonitos, agradam a muitas idades e já chegam prontos para entregar.

### Qual presente para mulheres até R$ 100 é o melhor?

Depende do jeito de quem vai receber. Para quem gosta de se cuidar, vale um kit de skincare ou de banho. Para quem gosta de casa cheirosa, uma vela ou um difusor. Para quem vive na rua, uma bolsa ou uma garrafa térmica.

### O que dar de presente feminino barato para amiga secreta?

Escolha algo de uso geral e bonito: uma vela, uma caneca, um kit de banho, um acessório ou uma garrafinha. Se você conhece o gosto dela, vale escolher algo ligado a ele, como um caderno ou um perfume suave.

### Quanto custa um bom presente para mulheres?

Neste guia, os presentes ficam entre cerca de R$ 24 e R$ 90. Para amigo secreto, o valor mais comum fica entre R$ 30 e R$ 60, e para presente em família muita gente escolhe até R$ 100.

### Perfume é um bom presente para mulheres?

Pode ser, desde que você conheça um pouco o gosto dela. Fragrâncias florais e suaves costumam agradar a mais pessoas. Se estiver em dúvida, prefira uma colônia, mais leve, ou outro mimo, como um kit de banho.

### Quais presentes femininos baratos servem para a mãe e para a sogra?

Kits de banho, velas aromáticas, difusores, pijamas, lenços e colônias costumam funcionar bem. São delicados e úteis, e dão para entregar sem medo de errar.

### Presente barato pode parecer caro?

Pode. A apresentação conta muito: embalagem caprichada, marca conhecida e um bilhete sincero deixam qualquer lembrança com cara de presente pensado.

## Presente para Mulheres Também Pode Ser um Grande Gesto

No fim das contas, o que torna um presente especial é a atenção por trás dele. Um presente simples, escolhido com carinho, vale mais do que um caro comprado no automático.

Entre as ideias desta lista, com certeza existe alguma que combina com a mulher que você quer presentear. E, se faltar tempo, lembre-se: um bilhete escrito à mão deixa qualquer escolha ainda melhor.

Se quiser mais inspiração, veja o nosso guia de presente barato com 34 ideias até R$ 100, as ideias de presente para esposa, o presente de Natal para amiga e a sugestão de presente de Natal por faixa de preço. Para o trabalho, temos o presente para chefe e o presente para professor.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), intro);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], loja = { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE };
  if (nota(a)) { loja.nota = nota(a); loja.avaliacoes = aval(a); }
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]], lojas: { amazon: loja } };
});
const capaAlt = 'Mulher sorridente abrindo um presente em frente à árvore de Natal, ideias de presente para mulheres até R$ 100';
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: capaAlt, largura: 1400, altura: 933, credito: 'Magnific' };
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-15', publicar: '2026-12-15T07:00:00-03:00',
  titulo: 'Presente para mulheres: 39 ideias até R$ 100 para o Natal',
  titleTagCompleto: 'Presente para mulheres: 39 ideias até R$ 100 para o Natal',
  desc: 'Presente para mulheres até R$ 100: 39 ideias de última hora para o Natal, de skincare e perfumes a bolsas, joias, pijamas e itens para a casa.',
  palavraChave: 'presente para mulheres',
  categorias: ['genero', 'preco', 'ocasiao'], cat: 'Gênero', trilha: 'genero', trilhaAtual: 'Mulheres', cor: 'rosa', pre: 'mul-',
  capa, cartao: capa,
  fatos: [['39 ideias', 'de presente para mulheres até R$ 100'], ['2 faixas de preço', 'até R$ 60 e de R$ 60 a R$ 100'], ['Preços da Amazon', 'conferidos em 09/12/2026']],
  pouco: [[idx('B07FFKS5KH'), 'Melhor no geral', 'Kit pronto em caixa de madeira, com nota 4,9.'], [idx('B0BPMQKXQB'), 'Melhor custo', 'Garrafa térmica bonita e útil por menos de R$ 35.'], [idx('B0HPY4WQSR'), 'Mais criativo', 'Canecas de vidro com uma rosa dentro.']],
  posNemTodo: null,
  marcas: ['Mulher percebe quando alguém pensou nela', 'um bilhete escrito à mão'],
  links: [['presente barato', 'presente-barato.html'], ['presente para esposa', 'presente-para-esposa.html'], ['presente de Natal para amiga', 'presente-de-natal-para-amiga.html'], ['sugestão de presente de Natal por faixa de preço', 'sugestao-de-presente-de-natal.html'], ['presente para chefe', 'presente-para-chefe.html'], ['presente para professor', 'presente-para-professor.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'mulheres'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'mulheres-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => { for (const t of T) { const d = path.join(orig, t[1] + '.jpg'); if (!fs.existsSync(d)) { const u = F[t[0]].i.replace(/\._[^/]*$/, '._AC_SL1000_.jpg'); const r = await fetch(u); if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); } } console.log('fotos ok', produtos.length, 'g1', g1.length, 'g2', g2.length); })();
