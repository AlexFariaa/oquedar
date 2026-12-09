// Monta conteudo/posts/presente-para-casa/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 09/12/2026 (Playwright): pesquisa-casa-fichas.json {asin:{p,r,v,i}}.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-para-casa', HOJE = '2026-12-09', raiz = path.join(__dirname, '..');
const F = require('./pesquisa-casa-fichas.json'), TX = require('./textos-casa.js');
// asin|foto|nome|tags|prós|contra|alt
const D = `B08KFQBGKB|giorno-casa-difusor-flor-de-laranjeira|Difusor de varetas Giorno Casa flor de laranjeira|Aroma,Casa cheirosa|Frasco de 150 ml;Sem chama nem tomada|Cheiro é gosto pessoal|Difusor de varetas Giorno Casa com aroma de flor de laranjeira, 150 ml
B0C6R8G61Z|coala-home-spray-cha-branco|Home spray Coala chá branco 260 ml|Aroma,Casa cheirosa|Serve em ambientes e tecidos;Mais de 3 mil avaliações|Spray não dura como uma vela|Home spray Coala para ambientes e tecidos com aroma de chá branco, 260 ml
B0DYL3JXQY|kit-velas-aromaticas-baunilha-lavanda|Kit com 2 velas aromáticas baunilha e lavanda|Vela,Aroma|Duas velas no kit;Cerca de 36 horas de duração|Poucas avaliações ainda|Kit com duas velas aromáticas de baunilha e lavanda, presente para casa
B0CJMG1WM1|minerva-vela-cha-branco-150g|Vela aromática Minerva chá branco 150 g|Vela,Aroma|Marca conhecida;Pote que serve de enfeite|Poucas avaliações ainda|Vela aromática Minerva com aroma de chá branco, 150 g
B08WLKJ48S|wolff-xicaras-cafe-cristal-coracao|Xícaras de café Wolff em cristal com pires coração|Xícaras,Café|Quatro xícaras com pires;Nota 4,8 em mais de 1.600 avaliações|Tamanho de cafezinho|Conjunto de quatro xícaras de café Wolff em cristal com pires em formato de coração, linha Pearl
B0D5JVS931|wolff-xicaras-cafe-cristal-fio-de-ouro|Xícaras de café Wolff em cristal com fio de ouro|Xícaras,Mesa posta|Fio de ouro na borda;Quatro xícaras com pires|Confira se combina com a louça dela|Conjunto de quatro xícaras de café Wolff em cristal com fio de ouro, linha Imperatriz, xícaras bonitas para presente para casa
B0B5LMNG3R|taca-vinho-tinto-xtra-cristal-460ml|Jogo de 6 taças de vinho tinto em cristal ecológico|Taças,Vinho|Seis taças de 460 ml;Nota 4,8 em mais de 1.100 avaliações|Taça alta pede cuidado na lavagem|Jogo de seis taças para vinho tinto Xtra em cristal ecológico de 460 ml
B0FDHS48C5|lumai-tabua-frios-bali|Tábua de frios e petisqueira Lumai Bali|Receber,Petiscos|Kit completo com acessórios;Nota 4,9|Ocupa espaço no armário|Tábua de frios e petisqueira Lumai Bali em bambu com acessórios, kit completo
B0G2KS33QH|formah-manta-algodao-piquet-verde|Manta de algodão piquet Formah verde|Manta,Sofá|100% algodão;Serve para sofá ou cama|Tamanho médio, não cobre sofá grande|Manta decorativa Formah de algodão piquet na cor verde, 1,60 x 2,00 m, para sofá ou cama
B0H22T4PQD|capas-almofada-pelucia-bege-nude|Kit com 2 capas de almofada de pelúcia bege nude|Almofada,Decoração|Duas capas no kit;Toque macio com relevo|Vendidas sem enchimento|Kit com duas capas de almofada decorativas em pelúcia bege nude com relevo
B08FK9HZJ4|buddemeyer-toalhas-florentina-branco|Jogo de toalhas Buddemeyer Florentina branco|Banho,Enxoval|Quatro peças extra soft;Nota 4,7 em mais de 8 mil avaliações|Branco pede cuidado na lavagem|Jogo de toalhas de banho Buddemeyer Florentina branco de quatro peças, presente para casa nova
B0BVBYRJXS|lumai-porta-chaves-cesto-preto|Porta-chaves Lumai com cesto metálico e ganchos de bambu|Entrada,Organização|Cinco ganchos de bambu;Nota 4,8|Precisa de furos na parede|Porta-chaves Lumai com cesto metálico preto e cinco ganchos de bambu
B0DXDB3BW1|relogio-parede-minimalista-rose-gold|Relógio de parede minimalista rose gold e branco|Relógio,Decoração|Visual limpo;25 cm de diâmetro|Poucas avaliações ainda|Relógio de parede minimalista rose gold e branco de 25 cm para decoração
B09SBGZGKD|abajur-madeira-rustico-e27|Abajur de madeira rústico com soquete E27|Abajur,Luz|Luz acolhedora de mesa;Nota 4,7 em mais de 800 avaliações|A lâmpada pode ser vendida à parte|Abajur de mesa de madeira rústico com soquete E27, decoração para casa
B0FF2RQNG9|lumai-bandejas-bambu-2-pecas|Kit com 2 bandejas de bambu com alça Lumai|Bandeja,Receber|Duas bandejas de tamanhos diferentes;Com alças|Bambu pede limpeza com pano úmido|Kit com duas bandejas de bambu com alça Lumai, de 36 x 25 cm e 40 x 29 cm
B0FBJ33FTK|jogo-americano-retangular-dourado-6-pecas|Kit com 6 jogos americanos retangulares dourados|Mesa posta,Natal|Seis peças;Lavável e resistente|Dourado nem sempre combina com a louça|Kit com seis jogos americanos retangulares dourados para mesa posta
B0CJYHXCRH|jogo-americano-redondo-verde-oliva-6-pecas|Kit com 6 jogos americanos redondos verde oliva|Mesa posta,Natal|Seis peças;Verde oliva elegante|Cor mais marcante|Kit com seis jogos americanos redondos verde oliva para mesa posta
B08NF5VZTS|esporao-kit-3-azeites-500ml|Kit com 3 azeites Herdade do Esporão 500 ml|Cozinha,Gourmet|Três garrafas de 500 ml;Nota 4,8|Item mais caro da lista|Kit com três azeites de oliva extra virgem Herdade do Esporão de 500 ml
B086Q6GFF9|montosco-azeite-trufado-125ml|Azeite extra virgem trufado Montosco 125 ml|Cozinha,Gourmet|Frasco pequeno e fácil de embrulhar;Sabor marcante|Trufa não agrada a todos|Azeite extra virgem trufado Montosco de 125 ml
B0DKZ9JKXK|brinox-cafeteira-italiana-verona-verde|Cafeteira italiana Brinox Verona verde 6 xícaras|Café,Cozinha|Faz seis xícaras;Cor verde diferente|Funciona só no fogão a gás ou similar|Cafeteira italiana Brinox Verona de alumínio na cor verde para seis xícaras
B08CXT9T23|songmics-espelho-redondo-61cm|Espelho redondo Songmics 61 cm com moldura preta|Espelho,Decoração|Moldura de metal;Nota 4,7 em mais de 1.500 avaliações|Item grande, combine a entrega|Espelho redondo Songmics de 61 cm com moldura de metal preta, decoração para casa
B09VLD29WF|oikos-caixa-palha-indiana-4-nichos|Caixa decorativa Oikos de palha indiana e bambu|Organização,Decoração|Quatro nichos;Material natural|Poucas avaliações ainda|Caixa decorativa Oikos de palha indiana e bambu com quatro nichos
B01N9QDKS2|oster-kit-vinho-inspire-inox|Kit para vinho Oster Inspire em inox|Vinho,Receber|Marca conhecida;Nota 4,6 em mais de 3.600 avaliações|Confira as peças na página|Kit para vinho Oster Inspire em inox
B0076SW6NI|lawrence-frames-porta-retrato-expresso|Porta-retrato de madeira Lawrence Frames expresso 21 x 28 cm|Foto,Decoração|Madeira escura;Nota 4,6 em mais de 2.600 avaliações|Foto entra à parte|Porta-retrato de madeira Lawrence Frames na cor expresso, 21 x 28 cm
B08X1NZPYH|lyor-jarra-vidro-fio-de-ouro-diamond|Jarra de vidro com fio de ouro LYOR Diamond 1,14 L|Mesa posta,Jarra|Fio de ouro delicado;Nota 4,8|Vidro pede cuidado|Jarra de vidro com fio de ouro LYOR Diamond de 1,14 litro
B08HD2BX52|artoid-caminho-de-mesa-natal|Caminho de mesa de Natal Artoid 33 x 183 cm|Natal,Mesa posta|Estampa natalina;Serve para ceia e aparador|Só serve na época do Natal|Caminho de mesa de Natal Artoid com boneco de neve, pássaros e árvores natalinas, 33 x 183 cm
B0H3WQLF3N|ruvolo-tacas-flute-cristal-150ml|Jogo de 6 taças flute de cristal Ruvolo 150 ml|Taças,Réveillon|Seis taças de cristal;Ótimo para espumante|Poucas avaliações ainda|Jogo de seis taças de champanhe flute em cristal Ruvolo Element de 150 ml, presente para casa nova
B0BTDNKVQL|jogo-6-copos-vidro-grosso-465ml|Jogo de 6 copos de vidro grosso 465 ml|Copos,Casa nova|Seis copos grandes;Preço baixo|Vidro simples, sem detalhe de cristal|Jogo de seis copos de vidro grosso de 465 ml para água, suco e drinks
B0B5LL9MXB|taca-vinho-branco-xtra-cristal-360ml|Jogo de 6 taças de vinho branco em cristal ecológico|Taças,Vinho|Seis taças de 360 ml;Nota 4,8|Cristal pede lavagem à mão|Jogo de seis taças para vinho branco Xtra em cristal ecológico de 360 ml
B0GNNF98DS|nevada-xicaras-cha-opaline-branco|Jogo de 6 xícaras com pires Nevada em vidro opaline|Xícaras,Chá|Seis xícaras e seis pires;Visual delicado|Só 14 avaliações|Jogo de seis xícaras de chá com pires Nevada em vidro branco opaline de 190 ml
B0H4R91YQC|xicaras-porcelana-pires-madeira-preto|Jogo de 6 xícaras de porcelana pretas com pires de madeira|Xícaras,Chá e café|Seis xícaras de 170 ml;Pires de madeira|Só 7 avaliações|Jogo de seis xícaras de porcelana pretas de 170 ml com pires de madeira
B0HKZWBFCC|budamix-6-canecas-porcelana-coloridas|Kit com 6 canecas de porcelana coloridas Budamix|Xícaras,Café|Seis cores diferentes;Tamanho de cafezinho|Ainda sem nota na página|Kit com seis canecas de porcelana coloridas Budamix de 100 ml para café expresso e chá
B0BLSQRFC2|vaso-ceramica-nordico-branco-fosco-25cm|Vaso de cerâmica nórdico branco fosco 25 cm|Vaso,Decoração|Cerâmica branca fosca;Nota 4,7 em mais de 1.300 avaliações|Item grande e mais caro|Vaso de cerâmica nórdico branco fosco de 25 cm para flores e capim-dos-pampas
B0GTDVMSK9|conjunto-3-vasos-ceramica-branca-minimal-line|Conjunto de 3 vasos de cerâmica branca Minimal Line|Vaso,Decoração|Três vasos de tamanhos diferentes;Visual minimalista|Nota 4,1 e preço alto|Conjunto de três vasos de cerâmica branca Minimal Line para decoração de mesa e prateleira
B0D5JG1ZRP|wolff-vaso-vidro-tulipa|Vaso de vidro Wolff Tulipa 19 cm|Vaso,Flores|Transparente e delicado;Nota 4,8 em mais de 300 avaliações|Pede flores para brilhar|Vaso de vidro Wolff Tulipa de 10 x 10 x 19 cm, vaso bonito para presente para casa
B09N52F5X6|ca-doro-vaso-vidro-murano-multicolor|Vaso de vidro murano multicolor Cá d'Oro|Vaso,Decoração|Efeito multicolor;Serve de peça de arte|Preço alto, perto de R$ 400|Vaso de vidro murano multicolor Cá d'Oro para flores e decoração
B0G1V32WFY|decanter-cristal-em-u-1500ml|Decanter de cristal em U 1,5 L com aerador|Vinho,Receber|Aerador para o vinho respirar;Formato elegante|Cristal pede cuidado|Decanter de cristal em formato de U de 1,5 litro com aerador para vinho
B0BHMKH8BM|cachepot-ceramica-preto-fosco-10x23|Cachepot de cerâmica preto fosco 10 x 23 cm|Plantas,Decoração|Acabamento fosco;Serve para vários vasinhos|Ainda sem nota na página|Cachepot decorativo de cerâmica redondo preto fosco de 10 x 23 cm para plantas
B0F4Q2QQLL|idea-velas-spa-day-210g|Vela aromática Spa Day Idea Velas 210 g|Vela,Relaxar|Cera vegana;Pote grande de 210 g|Poucas avaliações ainda|Vela aromática Spa Day Idea Velas de 210 g, lembrança para casa
B0F34YQ9FY|porta-retratos-madeira-linho-10x15|Porta-retratos de madeira e linho 10 x 15 cm|Foto,Decoração|Madeira com linho;Tamanho de foto revelada|Só 3 avaliações|Porta-retratos de madeira e linho para foto de 10 x 15 cm`.split('\n').map(l => l.split('|'));
const num = require('./num-preco.js');
const dec = s => +String(s).split('.').join('').replace(/[^0-9,]/g, '').replace(',', '.');
const preco = a => dec(F[a].p);
const T = D.map(t => { if (!TX[t[0]]) throw new Error('sem texto ' + t[0]); if (!F[t[0]]) throw new Error('sem ficha ' + t[0]); t[7] = TX[t[0]]; return t; });
if (T.length !== 40) throw new Error('contagem ' + T.length);
T.sort((x, y) => preco(x[0]) - preco(y[0]));
const nota = a => F[a].r ? +F[a].r.replace(',', '.') : null, aval = a => +String(F[a].v || '0').replace(/[^0-9]/g, '');
const idx = a => T.findIndex(t => t[0] === a) + 1;
const bloco = (t, i) => `### ${i + 1}. ${t[2]}\n\n${t[7].split('¶').join('\n\n')}\n`;
const g1 = T.filter(t => preco(t[0]) <= 60), g2 = T.filter(t => preco(t[0]) > 60 && preco(t[0]) <= 120), g3 = T.filter(t => preco(t[0]) > 120);
const lista = arr => arr.map(a => { if (!idx(a)) throw new Error('perfil: ' + a); return '- ' + T[idx(a) - 1][2]; }).join('\n');
const intro = `# Presente para casa: 40 ideias para o Natal e para casa nova

Se você está procurando um presente para casa que seja bonito, útil e que a pessoa use de verdade, este guia foi feito para você. Dezembro chegou, e com ele os jantares de Natal, as visitas, as mudanças de ano e o convite para conhecer a casa nova de alguém querido. Nessas horas, chegar de mãos vazias não dá, e escolher o que levar costuma travar todo mundo.

A boa notícia é que presente para casa é um dos mais fáceis de acertar. Uma vela cheirosa, uma xícara bonita, uma manta macia, um vaso para as flores ou uma tábua para servir os petiscos agradam quase todo mundo, porque todo mundo mora em algum lugar e quer deixá-lo mais aconchegante. É o tipo de lembrança que fica à vista e faz a pessoa se lembrar de você toda vez que olha.

Por isso reunimos 40 ideias de presente para casa nova e para o Natal, entre aromas, mesa posta, copos e taças, xícaras, decoração, cama e banho e itens de cozinha. Tem opção para mãe, sogra, amiga, casal que acabou de se mudar e colega do amigo secreto.

As ideias estão separadas por faixa de preço, do mais em conta ao mais caro, para você ir direto ao que cabe no seu orçamento. Se estiver com pressa, pule para a parte dos perfis, mais abaixo, e escolha pelo jeito de quem vai receber.

## Como escolhemos estes presentes para casa

Quando alguém procura um presente de casa nova, aparecem milhares de opções, e muitas parecem genéricas, ou mais utensílio de mercado do que presente. Para esta lista, olhamos para itens que têm cara de presente, de marcas conhecidas ou bem avaliados por quem comprou, com visual bonito e que a pessoa realmente usaria em casa.

Misturamos estilos de propósito. Tem opção para quem gosta de receber, de café e chá, de vinho, de decoração clássica ou moderna, e para quem gosta de uma casa cheirosa e aconchegante. Também avisamos quando um item tem poucas avaliações ou uma nota mais baixa, porque dar um presente certeiro depende de saber o que esperar.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente para casa até R$ 60

Aqui estão as lembranças mais em conta. São ótimas para amigo secreto, para levar quando você é convidado para um jantar e para quem você não quer deixar de fora no Natal. Presente para casa até R$ 60 também funciona como complemento: junte dois ou três itens e monte uma cesta.

${g1.map((t, i) => bloco(t, i)).join('\n')}
## Presente para casa de R$ 60 a R$ 120

Com um pouco mais de orçamento, entram velas de marca, mantas, decoração, azeites e itens de mesa posta com cara de mais caro. É a faixa mais comum para presente de casa nova e para amigo secreto de família.

${g2.map((t, i) => bloco(t, g1.length + i)).join('\n')}
## Presente para casa acima de R$ 120

Para ocasiões especiais, como casamento, chá de casa nova ou presente dividido entre vários amigos, estas ideias entregam mais. Têm material mais nobre, marca conhecida ou tamanho de peça de decoração.

${g3.map((t, i) => bloco(t, g1.length + g2.length + i)).join('\n')}
## Qual Presente para Casa Combina Mais com Cada Pessoa?

Se você ainda está em dúvida, uma boa forma de escolher é pensar no jeito de quem vai receber. O presente certo costuma ser aquele que combina com a rotina e com o gosto da pessoa.

### Para quem ama uma casa cheirosa

Aromas são presentes que a pessoa usa e lembra de você a cada vez. Como cheiro é pessoal, vale escolher aromas mais suaves e clássicos:

${lista(['B08KFQBGKB', 'B0C6R8G61Z', 'B0DYL3JXQY', 'B0CJMG1WM1', 'B0F4Q2QQLL'])}

### Para quem gosta de receber e de mesa bonita

Para quem faz jantar para os amigos e gosta de ver a mesa arrumada, vale olhar para:

${lista(['B0FBJ33FTK', 'B0CJYHXCRH', 'B08X1NZPYH', 'B0FF2RQNG9', 'B0FDHS48C5', 'B08HD2BX52'])}

### Para quem ama café, chá e vinho

Xícaras, taças e acessórios são presentes de casa que a pessoa usa em todos os encontros:

${lista(['B08WLKJ48S', 'B0D5JVS931', 'B0GNNF98DS', 'B0H4R91YQC', 'B0HKZWBFCC', 'B0DKZ9JKXK', 'B0H3WQLF3N', 'B0B5LMNG3R', 'B0B5LL9MXB', 'B0G1V32WFY', 'B01N9QDKS2'])}

### Para quem quer uma casa aconchegante

Para quem curte um fim de semana tranquilo no sofá, de manta, luz suave e uma xícara quente na mão, estas ideias funcionam bem:

${lista(['B0G2KS33QH', 'B0H22T4PQD', 'B09SBGZGKD', 'B08FK9HZJ4'])}

### Para quem gosta de decorar

Para quem acaba de se mudar, ou para quem muda a decoração a cada estação, escolha algo que combine com o estilo da casa:

${lista(['B0D5JG1ZRP', 'B0BLSQRFC2', 'B0GTDVMSK9', 'B09N52F5X6', 'B0BHMKH8BM', 'B08CXT9T23', 'B0DXDB3BW1', 'B0076SW6NI', 'B0F34YQ9FY', 'B09VLD29WF', 'B0BVBYRJXS'])}

### Para quem gosta de cozinhar

Azeites bons e uma cafeteira de verdade deixam a rotina da cozinha mais gostosa:

${lista(['B08NF5VZTS', 'B086Q6GFF9', 'B0DKZ9JKXK'])}

## Vale a Pena Dar um Presente para Casa?

Vale, e muito. A pessoa pode até ter tudo na casa, mas quase ninguém tem peças bonitas o bastante para receber bem: uma taça de cristal, uma tábua para servir, uma vela que perfuma o ambiente. Em casa nova, então, falta de tudo um pouco.

Também é uma ótima forma de presentear sem errar o gosto. Um item de casa em tom neutro, como uma manta bege, uma vela de aroma suave ou um vaso branco, combina com quase qualquer decoração.

Em amigo secreto, escolha algo de uso geral e bonito, dentro do valor combinado. Nesse caso, o capricho no embrulho faz toda a diferença.

## Como Embrulhar um Presente de Casa com Cuidado

Pequenos detalhes mudam tudo. Um papel bem dobrado, um laço de fita e um bilhete escrito à mão fazem um item de R$ 40 parecer muito mais caro.

Se puder, junte dois itens: uma vela com um fósforo bonito, um vaso com um buquê pequeno, xícaras com um pacote de café especial, uma garrafa de vinho com as taças. A soma continua razoável e o presente ganha cara de cesta.

Outra dica é escrever uma dedicatória curta, desejando felicidades na casa nova ou um Natal cheio de gente querida à mesa.

## Perguntas Frequentes

### O que dar de presente para casa nova?

Velas e difusores, xícaras e taças, mantas, vasos, porta-retratos e itens de mesa posta costumam ser as saídas mais fáceis. São bonitos, agradam a muitas idades e a pessoa usa logo na primeira semana na casa.

### Qual presente para casa é bom para o Natal?

Itens que combinam com a época, como velas aromáticas, caminho de mesa, taças de espumante e jogos americanos em verde ou dourado, funcionam bem. Se a pessoa não decora para o Natal, prefira peças que sirvam o ano inteiro, como manta, vaso e tábua.

### Quanto gastar em um presente de casa nova?

Neste guia, os presentes ficam entre cerca de R$ 36 e R$ 400. Para amigo secreto, o valor mais comum fica entre R$ 30 e R$ 80. Para casa nova de amigos próximos, muita gente escolhe entre R$ 60 e R$ 150, e para presente dividido entre vários, vale olhar a última faixa.

### Que presente de casa nova é barato e bonito?

Uma vela aromática, um difusor, um jogo de xícaras de café ou um vaso de vidro. Todos aparecem na faixa até R$ 60 e, com um bilhete à mão e um laço, parecem mais caros do que são.

### Vela é um bom presente para casa?

É, desde que o aroma seja suave. Baunilha, lavanda e chá branco costumam agradar a mais gente do que cheiros muito fortes. Na dúvida, escolha um difusor de varetas, que perfuma o ambiente sem chama.

### Dá para dar decoração de presente para casa nova?

Dá, e costuma ser um acerto quando você escolhe peças neutras: vaso branco ou de vidro, porta-retrato, manta bege e capas de almofada. Evite itens muito marcantes se não conhece o estilo da casa.

### Presente barato pode parecer caro?

Pode. A apresentação conta muito: embalagem caprichada, marca conhecida e um bilhete sincero deixam qualquer lembrança com cara de presente pensado.

## Presente para Casa Também Pode Ser um Grande Gesto

No fim das contas, o que torna um presente especial é a atenção por trás dele. Um presente simples, escolhido com carinho, vale mais do que um caro comprado no automático.

Entre as ideias desta lista, com certeza existe alguma que combina com a casa e com a pessoa que você quer presentear. E, se faltar tempo, lembre-se: um bilhete escrito à mão deixa qualquer escolha ainda melhor.

Se quiser mais inspiração, veja o nosso guia de presente barato com 34 ideias até R$ 100, a sugestão de presente de Natal por faixa de preço, o presente de Natal para amiga e as ideias de presente para esposa. Para o amigo secreto, temos o presente para amigo secreto criativo e o presente para chefe.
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
const capaAlt = 'Presente embrulhado com laço vermelho sobre sofá ao lado de manta e almofada, com árvore de Natal ao fundo, ideias de presente para casa';
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: capaAlt, largura: 1400, altura: 933, credito: 'Lummi' };
const menor = Math.round(Math.min(...T.map(t => preco(t[0])))), maior = Math.round(Math.max(...T.map(t => preco(t[0]))));
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-17', publicar: '2026-12-17T07:00:00-03:00',
  titulo: 'Presente para casa: 40 ideias para o Natal e casa nova',
  titleTagCompleto: 'Presente para casa: 40 ideias para Natal e casa nova',
  desc: 'Presente para casa: 40 ideias para o Natal e para casa nova, de velas e xícaras a vasos, mantas e itens de mesa posta, a partir de R$ ' + menor + '.',
  palavraChave: 'presente para casa',
  categorias: ['interesse', 'ocasiao'], cat: 'Interesse', trilha: 'interesse', trilhaAtual: 'Casa e decoração', cor: 'pessego', pre: 'cas-',
  capa, cartao: capa,
  fatos: [['40 ideias', 'de presente para casa para o Natal e casa nova'], ['3 faixas de preço', 'até R$ 60, de R$ 60 a R$ 120 e acima de R$ 120'], ['Preços da Amazon', 'conferidos em 09/12/2026']],
  pouco: [[idx('B08FK9HZJ4') - 1, 'Melhor no geral', 'Toalhas de marca conhecida, nota 4,7 em mais de 8 mil avaliações.'], [idx('B08WLKJ48S') - 1, 'Melhor custo', 'Xícaras de cristal com pires em coração, nota 4,8, por menos de R$ 40.'], [idx('B09N52F5X6') - 1, 'Mais marcante', 'Vaso de vidro murano multicolor, que vira peça de arte.']],
  posNemTodo: null,
  marcas: ['presente para casa é um dos mais fáceis de acertar', 'um bilhete escrito à mão'],
  links: [['presente barato', 'presente-barato.html'], ['sugestão de presente de Natal por faixa de preço', 'sugestao-de-presente-de-natal.html'], ['presente de Natal para amiga', 'presente-de-natal-para-amiga.html'], ['presente para esposa', 'presente-para-esposa.html'], ['presente para amigo secreto criativo', 'presente-para-amigo-secreto-criativo.html'], ['presente para chefe', 'presente-para-chefe.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'casa'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'casa-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => { for (const t of T) { const d = path.join(orig, t[1] + '.jpg'); if (!fs.existsSync(d)) { const u = F[t[0]].i.replace(/\._[^/]*$/, '._AC_SL1000_.jpg'); const r = await fetch(u); if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); } } console.log('fotos ok', produtos.length, 'g1', g1.length, 'g2', g2.length, 'g3', g3.length, 'menor', menor, 'maior', maior, 'meta', post.desc.length, 'title', post.titleTagCompleto.length); })();
