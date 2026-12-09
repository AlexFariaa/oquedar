// Monta conteudo/posts/presente-barato/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 09/12/2026 (Playwright): pesquisa-barato-fichas.json {asin:{p,r,v,i}}.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-barato', HOJE = '2026-12-09', raiz = path.join(__dirname, '..');
const F = require('./pesquisa-barato-fichas.json');
// asin|foto|nome|tags|prós|contra|alt|texto (parágrafos separados por ¶)
const T0 = `B00CTH0A1Q|uno-classico-mattel|Jogo de cartas UNO Clássico|Jogo,Família|108 cartas;Todo mundo conhece|Pede pelo menos duas pessoas|Jogo de cartas Mattel UNO Clássico com 108 cartas|Quem nunca perdeu a paciência em uma rodada de UNO? É o presente mais barato da lista e ainda rende horas de diversão.¶Serve para criança, adolescente, avô e amigo secreto de família. Só não leve para a mesa se não quiser ouvir "UNO!" até a ceia acabar.
B0DD4HW38X|quebra-cabeca-grow-doceria|Quebra-cabeça Grow Doceria Colorida 500 peças|Passatempo,Calma|500 peças;Arte colorida|Exige espaço na mesa|Quebra-cabeça Grow Doceria Colorida com 500 peças, presente barato|Para quem gosta de uma atividade tranquila, um quebra-cabeça é uma boa pedida. Este tem 500 peças e uma ilustração cheia de doces e cores.¶É indicado a partir de 10 anos, então funciona tanto para o sobrinho quanto para a tia que adora montar nas férias.
B0GZX1D2HF|luminaria-bola-de-cristal-3d|Luminária bola de cristal 3D com base de madeira|Decoração,Luz|LED colorido;Base de madeira|Peça pequena, para mesa de cabeceira|Luminária de mesa LED bola de cristal 3D com base de madeira|Uma luminária pequena que faz diferença na mesa de cabeceira ou na escrivaninha. A esfera de cristal assenta sobre uma base de madeira e acende em LED.¶Por menos de R$ 30, é daqueles presentes que parecem mais caros do que são.
B0HHG83MVT|caneca-vidro-natalina-3d|Caneca de vidro natalina 3D|Natal,Cozinha|400 ml;Visual de Natal|Poucas avaliações ainda|Caneca de vidro natalina 3D transparente de 400 ml, presente barato de Natal|Ótima para o amigo secreto da firma ou da turma. A caneca é de vidro transparente, com relevo natalino e capacidade de 400 ml.¶Dá para embrulhar junto com um sachê de chá ou um chocolate e transformar em um mimo completo.
B0CH1BVHDX|kit-cha-leao|Kit de chás Leão com 4 caixas|Chá,Relaxar|100 sachês no total;Sabores variados|Gosto de chá é pessoal|Kit com quatro caixas de chá Leão com 25 sachês cada|Quatro caixas com 25 sachês cada, em sabores diferentes. É um presente para quem gosta de uma pausa quentinha no fim do dia.¶Combina com a caneca de vidro da lista e vira uma cestinha de última hora.
B0GWKDN1GZ|projetor-astronauta-galaxia|Projetor astronauta galáxia com controle remoto|Criativo,Quarto|Controle remoto;Efeito de estrelas|Funciona melhor no escuro|Projetor astronauta galáxia LED com controle remoto, luz noturna estrelada|Um astronauta que projeta estrelas e nebulosas no teto. Vem com controle remoto, e o efeito aparece melhor no quarto escuro.¶Agrada crianças e adultos que adoram o céu. É um dos presentes mais criativos desta lista de presentes baratos.
B0FNQZC41Q|kit-granado-glicerina|Kit Granado com sabonetes em barra e líquido|Banho,Marca|Marca tradicional;Três sabonetes|Fragrância é gosto pessoal|Kit Granado Glicerina com dois sabonetes em barra de 90 g e sabonete líquido|A Granado é uma marca que muita gente associa a presente. Este kit traz dois sabonetes em barra de 90 g e um sabonete líquido.¶Cai bem para professor, vizinha, sogra e amigo secreto de qualquer grupo.
8550807567|habitos-atomicos|Livro Hábitos Atômicos|Livro,Desenvolvimento|Best-seller;Leitura prática|Quem já leu pode ter o livro|Livro Hábitos Atômicos, de James Clear, presente barato para quem quer mudar de hábitos|Um dos livros mais vendidos dos últimos anos, e com preço acessível. Ensina a criar bons hábitos com pequenas mudanças diárias.¶Para quem começa o ano com vontade de mudar, é um presente certeiro e barato.
B07K8WF98V|garrafa-contigo-matterhorn|Garrafa térmica Contigo Matterhorn 591 ml|Rotina,Marca|Inox de parede dupla;591 ml|Modelo mais simples que as grandes marcas|Garrafa térmica de inox Contigo Matterhorn de 591 ml, presente barato para amigo secreto|Uma garrafa de inox com parede dupla, que acompanha academia, trabalho e passeio. A Contigo é uma marca conhecida e o modelo tem milhares de avaliações positivas.¶É prático, útil e cabe em qualquer orçamento de amigo secreto.
B0CKBRSFWR|porta-retrato-mart-mdf|Porta-retrato Mart em MDF natural|Lembrança,Casa|MDF natural;Combina com tudo|Foto não acompanha|Porta-retrato Mart Collection em MDF natural|Um bom presente tem história, e foto emoldurada conta uma. Escolha uma imagem especial, imprima e entregue pronta no porta-retrato.¶É simples, bonito e mostra que você pensou em quem vai receber.
B0D9GDTM67|copo-termico-118l-rosa|Copo térmico 1,18 L com canudo, tampa e alça|Rotina,Hidratação|1,18 litro;Com canudo e alça|Grande para bolsas pequenas|Copo térmico de aço inoxidável de 1,18 litro com canudo, tampa e alça, rosa claro|O copo grande, com alça e canudo, virou febre. Este é de aço inoxidável, tem 1,18 litro e vem em rosa claro.¶Para quem vive com garrafinha na mão, é um presente barato e muito usado.
B09SJ5B94D|cubo-magico-rubiks-sunny|Cubo mágico Rubik's 3x3|Passatempo,Clássico|Marca original;Cabe na bolsa|Exige paciência|Cubo mágico Rubik's Sunny 3x3|O cubo original, com a marca que todo mundo conhece. É presente para criança curiosa e para adulto que gosta de desafio.¶Se quem recebe nunca montou um, prepare-se para assistir a muitas tentativas.
B0HJX2XDH1|kit-eudora-instance-morango|Kit Eudora Instance Morango Irresistível|Beleza,Natal|Dois itens;Cheirinho doce|Poucas avaliações ainda|Kit presente de Natal Eudora Instance Morango Irresistível com dois itens|Um kit da Eudora, marca que passa a imagem de presente de beleza. Traz dois itens com aroma de morango.¶É uma boa opção para amiga, prima ou colega.
B08BJ7ZTZM|carteira-couro50-slim|Carteira slim de couro legítimo Couro50|Acessório,Couro|Couro legítimo;Fina e discreta|Confira os compartimentos|Carteira masculina slim de couro legítimo Couro50|Carteira de couro legítimo por menos de R$ 55 é difícil de achar. Fina e discreta, cabe no bolso da calça sem fazer volume.¶Presente prático para pai, irmão, namorado ou amigo secreto masculino.
B09JKVKC47|lego-classic-placa-11023|LEGO Classic placa de construção 11023|Criativo,Infantil|Placa e peças coloridas;Várias montagens|Peças pequenas, não é para criança menor de 4 anos|LEGO Classic placa de construção 11023 com peças coloridas, presente barato|LEGO por esse preço é raro. Vem com a placa verde e peças coloridas para montar o que a imaginação mandar.¶Funciona com criança, adolescente e adulto que gosta de montar. É uma das melhores escolhas da lista.
B000GKUEVE|hot-wheels-pack-5-carros|Pacote com 5 carrinhos Hot Wheels|Infantil,Colecionável|Cinco carros;Modelos sortidos|Modelos podem variar|Pacote com cinco carrinhos Hot Wheels Mattel sortidos|Cinco carrinhos de metal, de modelos sortidos, para criança e colecionador. Menino ou menina, quase todo mundo gosta.¶Para sobrinho e filho de amigo, é uma lembrança certeira de última hora.
B0FXTPDFBF|kit-3-velas-italian-gelato|Kit com 3 velas aromáticas Italian Gelato|Vela,Casa|Embalagem de presente;Três aromas|Poucas avaliações ainda|Kit com três velas aromáticas Italian Gelato da Idea Velas em embalagem de presente|Três velas de 30 g, nos aromas limoncello cream, fragola sorbet e pistacchio dream, em embalagem de presente.¶Já chega pronto para entregar. Combina com amiga, colega e sogra.
B085N8W621|taco-gato-cabra-queijo-pizza|Jogo Taco Gato Cabra Queijo Pizza|Jogo,Amigos|Rápido de aprender;Dá muita risada|Melhor com 3 ou mais pessoas|Jogo de cartas Taco Gato Cabra Queijo Pizza da PaperGames|É o jogo da vez nas rodas de amigos. As regras são simples e a partida acaba em poucos minutos.¶Para a ceia de Natal ou o amigo secreto, rende risada garantida.
B07WQQ92XH|kit-churrasco-tramontina-plenus|Kit de churrasco Tramontina Plenus 3 peças|Churrasco,Marca|Inox;Marca conhecida|Presente masculino tradicional|Kit para churrasco Tramontina Plenus com três peças de inox|Garfo, faca e pegador de inox de uma marca tradicional. Para o amigo que vive no churrasco, é um mimo útil.¶Se quiser caprichar, acompanhe de um avental ou de um bom tempero.
B0BZTDMVR7|meias-lupo-6-pares|Kit de 6 pares de meias Lupo|Moda,Útil|Seis pares;Algodão respirável|Precisa acertar a numeração|Kit com seis pares de meias esportivas Lupo de algodão|Meia nunca é demais. O kit da Lupo traz seis pares de algodão respirável, boas para treino e dia a dia.¶Um presente simples, que quase todo mundo usa. Só confira a numeração.
B0CFSTKD4J|dobble-5-em-1|Jogo Dobble 5 em 1|Jogo,Família|Cinco jogos em um;De 2 a 8 jogadores|Exige atenção rápida|Jogo de cartas Dobble 5 em 1 da Asmodee, de 2 a 8 jogadores|Um jogo de reflexo, em que cada rodada é uma corrida para achar o símbolo igual. Vem com cinco modos e aceita de 2 a 8 jogadores.¶Funciona bem em família, entre amigos e em viagens.
B07ST327TG|aromatizador-eletrico-essencias|Kit aromatizador elétrico com essências|Casa,Aromas|Vem com essências;Bom para sala e quarto|Fragrância é gosto pessoal|Kit presente com aromatizador elétrico de ambiente e essências|Um aparelho que espalha aroma pela casa, com essências incluídas. Deixa o ambiente cheiroso sem acender vela.¶Agrada quem gosta de casa perfumada, e a nota é boa entre quem comprou.
B0FX36VGYB|granado-pink-duo-hidratacao|Kit Granado Pink Duo de hidratação|Beleza,Marca|Dois produtos;Marca tradicional|Embalagem pequena|Kit de hidratação Granado Pink Duo Essencial|Um kit de hidratação da Granado, em embalagem pequena e com ar de presente.¶É uma lembrança delicada para mãe, tia e colega de trabalho.
B0GWJFCKKD|power-bank-i2go-10000|Carregador portátil i2GO 10000 mAh|Tecnologia,Útil|Cabos acoplados;4 em 1|Para celulares e acessórios compatíveis|Carregador portátil power bank i2GO de 10000 mAh com quatro cabos|O power bank que dispensa levar cabo. Tem 10.000 mAh e cabos acoplados.¶Salva o dia de quem vive com 5% de bateria. É útil para qualquer pessoa que tenha celular.
B0HKP4SJR9|massageador-maozinha-aquecimento|Massageador mãozinha com aquecimento|Descanso,Útil|Aquecimento infravermelho;Recarregável por USB|Poucas avaliações ainda|Massageador mãozinha portátil com aquecimento infravermelho e recarga USB|Para quem passa o dia curvado no computador, um massageador é um alívio. Esse tem aquecimento infravermelho e recarrega por USB.¶Serve para pescoço, ombros e costas, e é um presente que cuida.
B085YDLGFR|caixa-de-som-i2go-essential|Caixa de som Bluetooth i2GO Essential Sound Go|Música,Tecnologia|10 W RMS;Resistente à água|Tamanho compacto|Caixa de som Bluetooth i2GO Essential Sound Go de 10 W RMS|Uma caixa de som Bluetooth de 10 W, resistente à água, e com mais de 11 mil avaliações. Boa para praia, piscina e churrasco.¶A nota fica entre as mais comentadas da lista.
B0GC94RH4S|stanley-stacking-black|Copo térmico Stanley Stacking 473 ml|Marca,Rotina|Marca desejada;Cabe no porta-copos|Mais caro que os outros copos|Copo térmico Stanley Stacking Black 2.0 de 473 ml|Stanley no nome, e por menos de R$ 90. O copo de 473 ml cabe no porta-copos do carro e mantém a bebida na temperatura.¶É o presente barato que parece caro.
B0888QVL22|natura-tododia-cereja-avela|Kit Natura Tododia Cereja e Avelã|Beleza,Marca|Hidratante de 400 ml;Cinco sabonetes|Aroma doce|Hidratante Natura Tododia Cereja e Avelã de 400 ml com caixa de cinco sabonetes|Hidratante grande e cinco sabonetes na mesma caixa. Natura tem cara de presente em qualquer roda.¶O aroma é de cereja com avelã, doce e gostoso.
B01DTZL5Z6|kit-barba-human|Kit para barba Human|Barba,Cuidado|Shampoo, balm e óleo;Kit completo|Só vale para quem usa barba|Kit para barba Human com shampoo 3 em 1, balm hidratante e óleo|Para quem tem barba, um kit completo: shampoo 3 em 1, balm hidratante e óleo de barba.¶Quase uma rotina de barbearia em casa, por menos de R$ 100.
B0GYZR4XQC|kopenhagen-degrade-duo|Caixa de bombons Kopenhagen Degradê Duo|Chocolate,Marca|Caixa de presente;176 g|Doce não agrada a todos|Caixa de bombons Kopenhagen Degradê Duo de 176 g, presente barato|Chocolate fino numa caixa que já chega com cara de presente. A Kopenhagen é referência em bombons.¶Se faltar tempo, é a saída elegante para amiga, chefe e família.`.split('\n').map(l => l.split('|'));
const SAI = new Set('B00CTH0A1Q B0DD4HW38X B0CH1BVHDX B09SJ5B94D B08BJ7ZTZM B09JKVKC47 B000GKUEVE B085N8W621 B07WQQ92XH B0BZTDMVR7 B0CFSTKD4J B0GWJFCKKD'.split(' '));
const NOVOS = `B086KVP25S|bombons-ferrero-collection|Bombons Ferrero Collection com 7 unidades|Chocolate,Marca|Sete bombons;Caixa de presente|Doce não agrada a todos|Bombons Ferrero Collection com sete unidades em caixa|Quem não gosta de ganhar bombom? Esta caixinha traz sete unidades de sabores diferentes da Ferrero.¶É pequena, bonita e resolve o presente de colega, vizinha e amigo secreto.
B0058LPNGW|lindt-lindor-branco|Chocolate branco Lindt Lindor, caixa de 100 g|Chocolate,Marca|Recheio cremoso;Marca suíça|Doce não agrada a todos|Chocolate branco com recheio cremoso Lindt Lindor em caixa de 100 g|A bolinha Lindor derrete na boca e a Lindt tem cara de chocolate de presente. A caixa tem 100 g de chocolate branco com recheio cremoso.¶Para quem gosta de doce, é um mimo certeiro.
B0G6DNVK2W|pantufa-bemmy-felpuda|Pantufa feminina felpuda BEMMY|Conforto,Casa|Felpuda e macia;Boa para o inverno|Confira a numeração|Pantufa feminina felpuda BEMMY de casa|Pantufa é daqueles presentes que ninguém compra para si e todo mundo adora ganhar. Esta é felpuda e macia.¶Combina com um chocolate e um bilhete, e vira um presente de Natal aconchegante.
B0H2CR62M1|kit-lip-gloss-balm-oil|Kit lip gloss, lip balm e lip oil|Beleza,Mimo|Três produtos;Embalagem rosa|Tons e brilho são gosto pessoal|Kit com lip gloss, lip balm e mini lip oil em embalagem rosa|Um kit de lábios com gloss, balm e um mini lip oil. É pequeno, colorido e vai bem na bolsa.¶Agrada adolescente, amiga e colega que adora maquiagem.
B0GZJ1S1LK|kit-trio-argolas-prata-925|Kit trio de argolas banhado a prata 925|Joia,Acessório|Três pares;Zircônias cravejadas|É banhado, pede cuidado|Kit com três pares de argolas femininas banhadas a prata 925 com zircônias|Três pares de argolas, para usar em dias diferentes ou dividir com a irmã. Têm zircônias e acabamento banhado a prata 925.¶Brinco é um presente querido, e o kit dá a sensação de ganhar bastante.
B00RIZHZEE|kit-spa-pes-granado-pink|Kit Spa para os Pés Granado Pink|Banho,Descanso|Marca tradicional;Mais de 500 avaliações|Fragrância é gosto pessoal|Kit Spa para os Pés Granado Pink|Um kit da Granado para um momento de descanso. É voltado aos pés, ótimo para quem passa o dia em pé.¶Com mais de 500 avaliações e nota 4,9, é um dos presentes mais bem avaliados da lista.
B0FTNT5NS7|kit-6-mascaras-faciais-coreanas|Kit com 6 máscaras faciais coreanas|Skincare,Mimo|Seis máscaras;Ácido hialurônico|Poucas avaliações ainda|Kit com seis máscaras faciais coreanas Beauty Friends com ácido hialurônico|Seis máscaras de tecido para um skincare em casa. É um presente para quem gosta de se cuidar.¶Dá para dividir um kit com a amiga em uma noite de cuidados.
B0HQLY64R9|kit-10-pinceis-maquiagem|Kit com 10 pincéis de maquiagem e nécessaire|Maquiagem,Organização|Dez pincéis;Nécessaire portátil|Poucas avaliações ainda|Kit com 10 pincéis de maquiagem e nécessaire portátil compacta|Dez pincéis e uma nécessaire para guardar tudo. Boa pedida para quem começa na maquiagem ou viaja bastante.¶Por esse preço, é um dos presentes que parecem maiores do que são.
B0H9JB6XDH|perfume-brand-collection-093|Perfume importado Brand Collection nº 093|Perfume,Mimo|25 ml;Boa para bolsa|Fragrância é gosto pessoal|Perfume importado Brand Collection nº 093 de 25 ml|Perfume em frasco de 25 ml, fácil de levar na bolsa. A Brand Collection faz fragrâncias inspiradas em perfumes famosos, a preços mais baixos.¶Antes de comprar, tenha em mente o gosto de quem vai ganhar, porque cheiro é muito pessoal.
B08NR4CNS7|easy-drinks-cosmopolitan|Mix para drinks Easy Drinks Cosmopolitan|Drinks,Festa|Prepara 6 drinks;Sem álcool|Álcool é por sua conta|Mixer de frutas Easy Drinks Clássico Cosmopolitan com cranberry e laranja|Um mixer sem álcool, feito com cranberry importado e que rende seis drinks. Basta misturar com a bebida de sua preferência.¶Combina com quem gosta de receber amigos e com a ceia de fim de ano.
B09HL49KGJ|porta-controle-claquete|Porta-controle claquete Geguton|Casa,Cinema|Três compartimentos;Visual de claquete|Preto e branco, sem variações|Porta-controle Geguton em formato de claquete de cinema|Um porta-controle com visual de claquete de cinema e três compartimentos, que guarda até seis controles.¶Para quem vive de filme e série e vive procurando o controle, é presente útil e divertido.
B0FKTRTSSR|taca-termica-inox-414ml|Taça térmica de inox 2 em 1 de 414 ml|Festa,Casa|Parede dupla;Vira copo ou taça|Pede cuidado com a limpeza|Taça térmica de inox de 414 ml 2 em 1 com haste removível|Uma taça de inox com parede dupla que mantém a bebida gelada. A haste sai e ela vira copo.¶É diferente de tudo que o amigo secreto costuma ganhar e não quebra.
B0HL254LZ3|luminaria-led-touch-usbc|Luminária de mesa LED touch recarregável|Casa,Estudo|Três temperaturas de luz;Recarga USB-C|Poucas avaliações ainda|Luminária de mesa LED touch recarregável por USB-C com três temperaturas de luz|Luminária sem fio, com controle por toque, intensidade ajustável e recarga USB-C. Serve para leitura e estudo.¶É o presente mais barato da lista e agrada a estudante e quem lê na cama.
B09JLJGDNH|kit-fiorucci-sabonete-locao|Kit Fiorucci com sabonete líquido e loção|Banho,Mimo|Dois produtos;Aroma de maracujá|Fragrância é gosto pessoal|Kit Fiorucci com sabonete líquido e loção de 200 ml|Sabonete líquido e loção hidratante em frascos de 200 ml. Um kit simples e cheiroso.¶Funciona como lembrancinha para vizinha, professora e colega.
6580921609|biblioteca-estoica|Biblioteca Estoica: Grandes Mestres, volume I|Livro,Filosofia|Box com 4 livros;Mais de 7 mil avaliações|Preço promocional pode mudar|Box Biblioteca Estoica Grandes Mestres volume I com quatro livros|Um box com quatro livros de filosofia estoica, com mais de 7 mil avaliações. O preço está em oferta no dia da conferência.¶Para quem gosta de ler e de pensar, é um presente com aparência de caro.
6553503567|diario-do-peregrino|Diário do Peregrino para anotações|Livro,Diário|Capa de imitação de couro;Para registros pessoais|Cada um escreve do seu jeito|Diário do Peregrino com capa de imitação de couro para anotações e registros pessoais|Um diário com capa de imitação de couro para anotar memórias e acontecimentos do dia a dia.¶Quem gosta de escrever e organizar os pensamentos vai usar o ano todo.`.split('\n').map(l => l.split('|'));
const TX = require('./textos-barato.js');
const T = [...T0.filter(t => !SAI.has(t[0])), ...NOVOS].map(t => { if (!TX[t[0]]) throw new Error('sem texto ' + t[0]); t[7] = TX[t[0]]; return t; });
if (T.length !== 34) throw new Error('contagem ' + T.length);
const num = s => +String(s).replace(/[^\d,]/g, '').replace(',', '.');
const PRECO = { '8550807567': 40.47, '6580921609': 30.98, '6553503567': 36.98 };
const preco = a => PRECO[a] || num(F[a].p);
T.sort((x, y) => preco(x[0]) - preco(y[0]));
const nota = a => +F[a].r.replace(',', '.'), aval = a => +F[a].v.replace(/[^\d]/g, '');
const idx = a => T.findIndex(t => t[0] === a) + 1;
// artigo.md
const bloco = (t, i) => `### ${i + 1}. ${t[2]}\n\n${t[7].split('¶').join('\n\n')}\n`;
const g1 = T.filter(t => preco(t[0]) <= 50), g2 = T.filter(t => preco(t[0]) > 50);
const lista = arr => arr.map(a => '- ' + T[idx(a) - 1][2]).join('\n');
const intro = `# Presente barato: 34 ideias de última hora (até R$ 100)

Chegou dezembro, e com ele aquela lista de gente para presentear: o amigo secreto da firma, a amiga da faculdade, a sogra, a professora, o vizinho que sempre ajuda. Quando a gente olha para a conta no fim do mês, bate a dúvida: como escolher um presente barato que não pareça comprado às pressas?

A boa notícia é que dá para presentear bem sem gastar muito. Presente barato não é sinônimo de presente sem graça. Um bom chocolate, um livro certeiro, um kit cheiroso ou uma lembrança com um bilhete escrito à mão podem emocionar mais do que algo caro escolhido no automático.

Por isso, reunimos 34 ideias de presente barato, todas até R$ 100, para você resolver aquele presente de última hora com carinho. Tem presente para mulher, para homem, para adolescente, para o amigo secreto e para quem você quer lembrar no Natal sem pesar no bolso.

Separamos as sugestões por faixa de preço, do mais em conta ao mais caro, para você ir direto ao que cabe no seu orçamento. Se estiver com pressa, pule para a parte dos perfis, mais abaixo, e escolha pelo jeito de quem vai receber.

## Como escolhemos estes presentes baratos

Quando alguém procura presentes baratos, aparecem milhares de opções. O problema é que muitas parecem genéricas, sem personalidade, ou chegam em uma embalagem que denuncia que o presente foi comprado na pressa.

Para esta seleção, procuramos itens de marcas conhecidas, kits que já têm cara de presente, produtos bem avaliados por quem comprou e ideias que agradam de verdade. Também misturamos estilos: tem opção para quem gosta de chocolate, de livros, de beleza, de casa aconchegante e de tecnologia.

A ideia não é só listar produtos em conta, mas reunir lembranças que mostrem atenção. Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente barato até R$ 50

Aqui estão os presentes de última hora mais em conta. São boas ideias de lembrancinha barata para amigo secreto de grupo grande, para o Natal e para aquela pessoa que você não quer deixar de fora.

${g1.map((t, i) => bloco(t, i)).join('\n')}
## Presente barato de R$ 50 a R$ 100

Com um pouco mais de orçamento, entram marcas conhecidas, kits completos e presentes com cara de mais caros. Ainda assim, nada passa de R$ 100.

${g2.map((t, i) => bloco(t, g1.length + i)).join('\n')}
## Qual Presente Barato Combina Mais com Cada Pessoa?

Se você ainda está em dúvida, uma boa forma de escolher é pensar no perfil de quem vai receber. Nem sempre o presente mais caro é o mais marcante. Muitas vezes, a melhor escolha é aquela que combina com o gosto e com a rotina da pessoa.

### Para quem ama chocolate e doces

Quando você não sabe o gosto da pessoa, chocolate costuma ser uma aposta segura. Estas opções funcionam bem como lembrancinha barata para amigo secreto, colega e família:

${lista(['B086KVP25S', 'B0058LPNGW', 'B0GYZR4XQC', 'B08NR4CNS7'])}

### Para quem gosta de se cuidar

Kits de beleza e de banho são ótimos para mãe, sogra, amiga e colega. Dão aquele ar de carinho e cabem no orçamento:

${lista(['B0FNQZC41Q', 'B0FX36VGYB', 'B00RIZHZEE', 'B0H2CR62M1', 'B0888QVL22', 'B09JLJGDNH'])}

### Para quem gosta de ler e de ficar em casa

Para quem curte um dia tranquilo, com leitura, filme ou luz baixinha, vale olhar com carinho para:

${lista(['8550807567', '6580921609', '6553503567', 'B0HL254LZ3', 'B09HL49KGJ', 'B0G6DNVK2W'])}

### Para o amigo secreto de última hora

Amigo secreto é a ocasião em que mais se procura presente barato, e a regra é simples: escolha algo que quase todo mundo usa.

${lista(['B07K8WF98V', 'B0HHG83MVT', 'B0FKTRTSSR', 'B0GC94RH4S', 'B0D9GDTM67', 'B0FXTPDFBF'])}

### Para adolescentes e jovens

Adolescente costuma gostar de coisas divertidas, coloridas e diferentes. Estas ideias funcionam bem como presente de Natal barato:

${lista(['B0GWKDN1GZ', 'B0H2CR62M1', 'B085YDLGFR', 'B0GZX1D2HF', 'B0HQLY64R9'])}

### Para ele: pai, irmão e amigo

Presente para homem costuma ser o mais difícil de acertar. Estas ideias ajudam a fugir do óbvio sem gastar muito:

${lista(['B01DTZL5Z6', 'B07K8WF98V', 'B0GC94RH4S', 'B085YDLGFR', '8550807567'])}

## Vale a Pena Dar um Presente Barato?

Essa é uma dúvida bem comum, principalmente perto do Natal, quando o orçamento já está apertado.

A verdade é que o valor do presente quase nunca é o que a pessoa lembra. O que fica é a sensação de que alguém pensou nela. Um presente barato, bem escolhido e bem apresentado, pode ser muito mais marcante do que um caro entregue sem cuidado.

Muita gente tem receio de que uma lembrança em conta pareça falta de carinho. Mas isso só acontece quando o presente é aleatório. Quando ele conversa com o gosto de quem recebe, o preço fica em segundo plano.

Também vale lembrar que, em amigo secreto, existe quase sempre um valor combinado. Nesse caso, escolher um presente barato dentro do limite é o que se espera, e o capricho no embrulho faz toda a diferença.

## Como Transformar um Presente Barato em um Presente Bonito

Pequenos detalhes mudam tudo. Um papel de embrulho bem dobrado, um laço e um bilhete escrito à mão fazem um item de R$ 30 parecer muito mais caro.

Se puder, junte dois itens baratos: uma caneca com um chocolate, uma pantufa com um bilhete, um livro com um marcador. A soma continua barata e o presente ganha cara de cesta.

Outra dica é pensar na apresentação. Uma caixinha, uma sacola bonita ou até uma fita colorida deixam a lembrança mais caprichada. E, se der, escreva uma dedicatória curta. Ela transforma qualquer presente em algo só seu.

## Perguntas Frequentes

### O que dar de presente barato?

Chocolates, livros, kits de sabonete, canecas e velas aromáticas costumam ser as saídas mais fáceis. São baratos, agradam quase todo mundo e já chegam prontos para entregar, ótimos para quem precisa de um presente de última hora.

### Quanto custa um presente barato?

Neste guia, os presentes ficam entre cerca de R$ 20 e R$ 95. Para amigo secreto de grupo grande, o valor mais comum fica entre R$ 30 e R$ 60, e para presente de Natal em família muita gente escolhe até R$ 100.

### Qual é o melhor presente barato para amigo secreto?

O melhor é aquele que quase todo mundo usa: garrafa térmica, caneca, chocolate, kit de sabonete ou vela aromática. Se você conhece o gosto da pessoa, vale escolher algo ligado a ele, como um livro ou um kit de beleza.

### Qual lembrancinha barata é boa para o Natal?

Bombons, canecas natalinas, velas e kits de banho funcionam muito bem. São delicados, bonitos e dão para entregar para vizinha, professora, colega e família sem gastar muito.

### Qual presente barato serve para homem e para mulher?

Livros, garrafas térmicas, canecas, chocolates e caixas de som servem para qualquer pessoa. Para ir no seguro, escolha um item de uso geral e capriche na embalagem.

### Presente barato pode parecer caro?

Pode. A apresentação conta muito: embalagem caprichada, marca conhecida e um bilhete sincero deixam qualquer lembrança com cara de presente pensado.

### Chocolate é uma boa opção de presente barato?

Sem dúvida. Chocolate é um dos presentes mais queridos e raramente erra, especialmente quando vem em uma caixa bonita. Só vale lembrar de conferir se a pessoa tem alguma restrição alimentar.

## Presente Barato Também Pode Ser um Grande Gesto

No fim das contas, o que torna um presente especial é a atenção por trás dele. Um presente simples, escolhido com carinho, vale mais do que um caro comprado no automático.

Entre as ideias desta lista, com certeza existe alguma que combina com a pessoa que você quer presentear, seja um chocolate, um livro, um kit cheiroso ou uma lembrança divertida. E, se faltar tempo, lembre-se: um bilhete escrito à mão deixa qualquer escolha ainda melhor.

Se ainda procura outras inspirações, veja nosso guia de sugestão de presente de Natal por faixa de preço. Para o amigo secreto, temos ideias de presente para amigo secreto criativo, e para o trabalho, o presente para chefe e o presente para professor.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), intro);
// post.json
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => ({ nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]],
  lojas: { amazon: { url: `https://www.amazon.com.br/dp/${t[0]}?tag=oquedar09-20`, nota: nota(t[0]), avaliacoes: aval(t[0]), preco: preco(t[0]), verificado: HOJE } } }));
const capaAlt = 'Mulher sorrindo segurando um presente embrulhado em papel kraft com laço verde, ideias de presente barato';
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: capaAlt, largura: 1400, altura: 933, credito: 'Magnific' };
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-14', publicar: '2026-12-14T07:00:00-03:00',
  titulo: 'Presente barato: 34 ideias de última hora (até R$ 100)',
  titleTagCompleto: 'Presente barato: 34 ideias de última hora até R$ 100',
  desc: 'Presente barato de última hora: 34 ideias até R$ 100 para Natal e amigo secreto, de chocolates e livros a kits de beleza e itens para a casa.',
  palavraChave: 'presente barato',
  categorias: ['preco', 'ocasiao'], cat: 'Preço', trilha: 'preco', trilhaAtual: 'Até R$ 100', cor: 'pessego', pre: 'bar-',
  capa, cartao: capa,
  fatos: [['34 ideias', 'de presente barato até R$ 100'], ['2 faixas de preço', 'até R$ 50 e de R$ 50 a R$ 100'], ['Preços da Amazon', 'conferidos em 09/12/2026']],
  pouco: [[idx('8550807567'), 'Melhor no geral', 'Best-seller com quase 30 mil avaliações.'], [idx('B0HL254LZ3'), 'Melhor custo', 'O mais barato da lista e serve para quase todo mundo.'], [idx('B0GWKDN1GZ'), 'Mais criativo', 'Um astronauta que projeta estrelas no teto.']],
  posNemTodo: null,
  marcas: ['Presente barato não é sinônimo de presente sem graça', 'um bilhete escrito à mão'],
  links: [['sugestão de presente de Natal por faixa de preço', 'sugestao-de-presente-de-natal.html'], ['presente para amigo secreto criativo', 'presente-para-amigo-secreto-criativo.html'], ['presente para chefe', 'presente-para-chefe.html'], ['presente para professor', 'presente-para-professor.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'barato'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'barato-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => { for (const t of T) { const d = path.join(orig, t[1] + '.jpg'); if (!fs.existsSync(d)) fs.writeFileSync(d, Buffer.from(await (await fetch(F[t[0]].i)).arrayBuffer())); } console.log('fotos ok', produtos.length); })();
