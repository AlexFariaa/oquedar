// Monta conteudo/posts/presente-de-batizado/{artigo.md,post.json}, baixa as fotos e gera a lista de recorte.
// Dados da Amazon lidos em 09 e 10/12/2026 (Playwright): pesquisa-batizado-candidatos.json e pesquisa-batizado-fichas.json.
const fs = require('fs'), path = require('path');
const SLUG = 'presente-de-batizado', HOJE = '2026-12-10', raiz = path.join(__dirname, '..');
const F = Object.fromEntries(require('./pesquisa-batizado-candidatos.json').itens.map(x => [x.asin, x]));
const FI = require('./pesquisa-batizado-fichas.json'), TX = require('./textos-batizado.js');
// asin|foto|nome|tags|prós|contra|alt|modo da foto
const D = Object.fromEntries(`6556178292|biblia-do-bebe-livro-fofinho|Bíblia do Bebê com páginas fofinhas|Bíblia,Primeira leitura|Bem em conta;Aguenta mãos pequenas|Histórias bem resumidas|Livro Bíblia do Bebê com capa fofinha e animais, presente de batizado barato
B088H6T1MS|buba-naninha-leaozinho|Naninha de leãozinho Buba|Sono,Pelúcia|Macia;Serve para menino ou menina|Sem tema religioso|Naninha Buba de leãozinho marrom em tecido macio
B0CGG1QK3D|tramontina-talheres-infantis-estojo|Talheres infantis Tramontina com estojo|Alimentação,Dia a dia|Estojo para passeio;Inox durável|Só vai ser usado daqui a uns meses|Conjunto de talheres infantis Tramontina em inox com estojo|recorte
8535622446|album-meu-batismo-luxo|Álbum Meu Batismo encadernado|Recordação,Fé|Feito para a data;Textos bíblicos|Fotos precisam ser impressas|Álbum Meu Batismo encadernado com letras douradas na capa|foto
B0D8XDBKRP|almofada-naninha-nossa-senhora-aparecida|Almofada de Nossa Senhora Aparecida|Devoção,Pelúcia|Muito barata;Enfeita o quarto|Mais indicada a famílias católicas|Almofada naninha de Nossa Senhora Aparecida com manto azul
B07M8LJPSC|adijomar-cofrinho-baby-rex|Cofrinho de dinossauro Baby Rex|Poupança,Divertido|Alegre;Não quebra fácil|Sem tema religioso|Cofrinho infantil Adijomar de dinossauro amarelo e azul
8537642630|box-meu-primeiro-tesouro-biblico|Box Meu Primeiro Tesouro Bíblico|Bíblia,Brincar e ler|Seis livrinhos;Vira quebra-cabeça|Livrinhos pequenos|Box Meu Primeiro Tesouro Bíblico com seis livrinhos infantis
B0DK61QQBX|luminaria-cristal-nossa-senhora-aparecida|Luminária de cristal de Nossa Senhora Aparecida|Devoção,Quarto|Luz suave;Preço baixo|É decoração, não brinquedo|Luminária de cristal com Nossa Senhora Aparecida, presente de batizado religioso|foto
8578604091|biblia-devocional-da-princesinha|Bíblia devocional da princesinha|Bíblia,Para ela|Orações para a noite;Acompanha o crescimento|Os pais precisam ler no começo|Capa da Bíblia devocional da princesinha em tons de rosa
B07FK38TYP|milk-boneca-primeira-oracao|Boneca que faz a primeira oração|Brinquedo,Fé|Ensina a rezar brincando;Vestido branco|Para crianças maiorzinhas|Boneca Little Baby de vestido branco que faz a primeira oração
853763963X|maletinha-mais-belas-historias-da-biblia|Maletinha As Mais Belas Histórias da Bíblia|Bíblia,Leitura em família|Fácil de carregar;Vários livrinhos|Ocupa espaço na estante|Maletinha com livros das mais belas histórias da Bíblia
B0DSD5MNF2|terco-infantil-caixinha-anjo-da-guarda|Terço infantil com caixinha do Anjo da Guarda|Terço,Tradição|Vem em caixinha;Muito significado|Não é para o bebê manusear|Terço infantil com caixinha da oração do Anjo da Guarda, presente de batizado tradicional|foto
B07N26NZMG|papi-toalha-capuz-bordado-bebe|Toalha de banho com capuz bordado Papi|Banho,Útil|Forrada e macia;Dura bastante|Presente mais prático que simbólico|Toalha de banho Papi com capuz bordado de ursinho|foto
855070167X|o-album-do-meu-batismo|O Álbum do Meu Batismo|Recordação,Fotos|Delicado;Os convidados podem escrever|Poucas unidades costumam aparecer|Livro O Álbum do Meu Batismo com pomba e detalhes dourados na capa|foto
B07XYCMWB1|rommanel-brinco-argola-cristal-azul|Brinco de argolinha Rommanel|Joia,Para ela|Marca conhecida;Fecho firme|Pede orelha já furada|Brinco Rommanel de argola dourada com cristal azul pendurado
B0CWS19TQB|ursinho-que-reza-azul|Ursinho que reza azul|Pelúcia,Oração|Reza junto com a criança;Encanta na hora|Confira as pilhas|Ursinho de pelúcia que reza com pijama azul, presente de batizado para menino
B0CD9CWS8L|imagem-anjo-da-guarda-resina|Imagem do Anjo da Guarda em resina|Devoção,Decoração|Cheia de detalhes;Tradicional|Precisa ficar no alto|Imagem de resina do Anjo da Guarda com duas crianças
B07X9JN4X6|natura-mamae-e-bebe-mini-kit|Kit Natura Mamãe e Bebê|Cuidado,Cheirinho|Marca querida;Tamanho de bolsa|Acaba rápido|Kit Natura Mamãe e Bebê com três frascos pequenos|recorte
8550702781|le-petit-livro-do-bebe|Le Petit: o livro do bebê|Memórias,Pais|Ilustrações lindas;Tem pop-up|Pede tempo para preencher|Le Petit, o livro do bebê, com capa ilustrada|recorte
B0D6X98KXL|zip-boneca-nossa-senhora-aparecida|Boneca de Nossa Senhora Aparecida Zip|Devoção,Brinquedo|Macia;Apresenta a fé com carinho|Mais indicada a famílias católicas|Boneca de pano Zip de Nossa Senhora Aparecida com terço
B099DLL6R6|colar-infantil-cruz-com-inicial|Colar de cruz com inicial|Joia,Personalizado|Leva a letra do nome;Discreto|Só para criança maior, com adulto por perto|Colar de cruz delicado com pingente de inicial
B07DHS5YXP|buba-manta-com-naninha-ovelhinha-rosa|Manta com ovelhinha Buba|Aconchego,Pronto para presente|Duas peças em uma;Vem amarrada com laço|A cor precisa combinar|Manta de bebê Buba rosa com naninha de ovelhinha
B0F3HG4H7T|primeiro-terco-caixa-de-madeira|Primeiro terço em caixa de madeira|Terço,Herança|Caixa com cruz;Serve para menino ou menina|Frase em inglês|Terço de contas claras em caixa redonda de madeira com cruz
B0CYJFJYXP|sapatilha-batizado-bebe-laco-branca|Sapatilha branca de batizado com laço|Roupa,Para ela|Solado macio;Vira lembrança|Precisa saber o número|Sapatilha branca de bebê com laço para batizado|recorte
B074V6RG5G|medalha-de-berco-anjo-da-guarda|Medalha de berço do Anjo da Guarda|Proteção,Quarto|Vem embalada para presente;Delicada|Fica fora do alcance do bebê|Medalha de berço branca com Anjo da Guarda e fita de cetim, presente de batizado delicado|recorte
B098XRYG89|maral-arca-de-noe-brinquedo|Arca de Noé de brinquedo Maral|Brinquedo,História bíblica|Ensina brincando;Muito colorida|Peças para crianças maiores|Brinquedo Arca de Noé Maral com bonecos e animais|recorte
B09SFNFZPL|tony-sandy-pulseira-inicial-coracao|Pulseira com inicial Tony & Sandy|Joia,Afilhada maior|Letra à escolha;Pingentes delicados|Tamanho grande para bebê|Pulseira prateada Tony & Sandy com coração de inicial e chave
B0CWRZ194W|ursinho-que-reza-rosa|Ursinho que reza rosa|Pelúcia,Oração|Fofo;Faz parte da hora de dormir|Confira as pilhas|Ursinho de pelúcia que reza com pijama rosa
B09BV5JKP8|cruz-de-parede-batismo-menino|Cruz de parede de batismo para menino|Quarto,Lembrança|Caixa com laço;Dura a vida toda|Pode vir com texto em inglês|Cruz de parede prateada com menino rezando em caixa azul, presente de batizado para afilhado
B0DMD4DGVN|caixa-capsula-do-tempo-bebe-madeira|Caixa cápsula do tempo de madeira|Memórias,18 anos|Ideia emocionante;Madeira gravada|Escrita em inglês|Caixa de madeira cápsula do tempo gravada com beija-flor
B07HQVYRXY|pearhead-cofrinho-porquinho-ceramica-rosa|Cofrinho de cerâmica Pearhead|Poupança,Decoração|Bonito na estante;Abre sem quebrar|É de cerâmica, pede cuidado|Cofrinho de porquinho Pearhead de cerâmica rosa
B07BHXHCP9|porta-retrato-batismo-com-cruz|Porta-retrato de batismo com cruz|Foto,Estante|Feito para a data;Cruz em destaque|Palavra em inglês|Porta-retrato de batismo Roman claro com cruz brilhante|recorte
B0D77TXZHS|macacao-batizado-menino-gravata-borboleta|Macacão de batizado com gravata borboleta|Roupa,Para ele|Peça única;Elegante|Precisa acertar o tamanho|Macacão branco de batizado para menino com colete e gravata borboleta|foto
B0B1DFG7D3|quadro-anjo-da-guarda-emoldurado|Quadro do Anjo da Guarda|Decoração,Fé|Já vem emoldurado;Imagem clássica|Estilo antigo não agrada a todos|Quadro emoldurado do Anjo da Guarda com duas crianças na ponte|recorte
B0B1VZNTQ7|rommanel-pulseira-gota-rosa|Pulseira Rommanel com gota rosa|Joia,Para guardar|Banhada a ouro;Delicada|Para quando a menina crescer|Pulseira fina Rommanel dourada com pedra rosa em gota
B0HJYKCNWX|kit-vela-toalha-concha-batismo|Kit de batismo com vela, toalha e concha|Cerimônia,Padrinhos|Tudo para o rito;Vira recordação|Confirme o que a igreja já fornece|Kit de batismo com vela, toalha com cruz dourada e concha|foto
B08BFFYLH9|vestido-longo-branco-batizado|Vestido longo branco de batizado|Roupa,Tradição|Lindo nas fotos;Vem com touca|Precisa acertar o tamanho|Vestido longo branco de batizado para bebê com touca|foto
B0F9FJCV7B|kit-pegada-bebe-moldura-madeira|Kit de pegada do bebê com moldura|Memórias,Criativo|Sem sujeira;Vira quadro|O bebê precisa colaborar|Kit de pegada de mão e pé do bebê com molduras|foto
B0D8B4FS9M|caixa-de-musica-carrossel-rosa|Caixa de música carrossel com luz|Quarto,Encantamento|Gira e acende;Muito bonita|O mais caro da lista|Caixa de música carrossel rosa com cavalinhos e luz|foto`.split('\n').map(l => { const c = l.split('|'); return [c[0], c]; }));
// ordem do artigo: dentro de cada faixa as categorias se alternam
const G = [
  '6556178292 B088H6T1MS 8535622446 B0DK61QQBX B0CGG1QK3D 8537642630 B0D8XDBKRP B07M8LJPSC 8578604091 B07FK38TYP 853763963X',
  'B0DSD5MNF2 B07N26NZMG 855070167X B07XYCMWB1 B0CWS19TQB B0CD9CWS8L B07X9JN4X6 8550702781 B0D6X98KXL B099DLL6R6 B07DHS5YXP B0F3HG4H7T B0CYJFJYXP B074V6RG5G B098XRYG89 B09SFNFZPL B0CWRZ194W B09BV5JKP8 B0DMD4DGVN',
  'B07HQVYRXY B07BHXHCP9 B0D77TXZHS B0B1DFG7D3 B0B1VZNTQ7 B0HJYKCNWX B0F9FJCV7B B08BFFYLH9 B0D8B4FS9M',
].map(g => g.split(' '));
const dec = s => +String(s).split('.').join('').replace(/[^0-9,]/g, '').replace(',', '.');
const preco = a => dec(FI[a].preco);
const T = G.flat().map(a => { const t = D[a]; if (!t || !TX[a] || !F[a] || !FI[a]) throw new Error('falta ' + a); return t; });
if (T.length !== 39 || Object.keys(D).length !== 39) throw new Error('contagem ' + T.length + ' ' + Object.keys(D).length);
G.forEach((g, k) => g.forEach(a => { const p = preco(a); if ([p > 60, p <= 60 || p > 150, p <= 150][k]) throw new Error('faixa errada ' + a + ' ' + p); }));
const nota = a => F[a].nota ? +F[a].nota.replace(',', '.') : null, aval = a => +String(F[a].avaliacoes || '0').replace(/[^0-9]/g, '');
const idx = a => { const i = T.findIndex(t => t[0] === a) + 1; if (!i) throw new Error('idx ' + a); return i; };
const bloco = a => `### ${idx(a)}. ${D[a][2]}\n\n${TX[a].split('¶').join('\n\n')}\n`;
const lista = arr => arr.map(a => '- ' + D[a][2]).join('\n');
const texto = `# Presente de batizado: o que dar, com 39 ideias

Você foi convidado para um batizado, ou melhor ainda, foi chamado para ser madrinha ou padrinho. Vem a alegria e, logo depois, a dúvida: o que dar? Um bom presente de batizado não precisa ser caro. Precisa combinar com o momento e ter um pouco de você dentro.

O batismo é uma das primeiras grandes datas na vida de uma criança. Ela não vai se lembrar, mas a família vai contar essa história muitas vezes, mostrando as fotos e os presentes guardados. É por isso que um terço, um álbum ou uma pequena joia fazem tanto sentido: eles continuam ali quando a criança já tem idade para perguntar quem deu.

Juntamos 39 ideias de presente para batizado, separadas por faixa de preço. Tem Bíblia para bebê, terço, lembranças do Anjo da Guarda, roupa para a cerimônia, joias delicadas, pelúcias que rezam, cofrinhos e itens para guardar as memórias do dia. Há opção para menino, para menina e para quem batiza já crescido.

Se você é padrinho ou madrinha, vale pensar em algo que dure. Se é convidado, um mimo útil ou um livrinho já mostra carinho. E se a família não é católica, também há ideias sem imagens religiosas, para presentear do jeito certo.

Uma dica antes de começar: converse com os pais. Em poucos minutos dá para descobrir se falta a roupa, se alguém já vai dar o terço ou se a madrinha ficou encarregada da vela. Assim o seu presente chega para somar.

## Como escolhemos cada presente de batizado

Procuramos presentes com significado, bonitos de abrir e bem avaliados por quem comprou, sempre que havia avaliações suficientes. Misturamos o tradicional religioso com coisas práticas que os pais vão usar de verdade.

Também avisamos quando a peça é para a criança usar só mais tarde, como as joias, e quando vale confirmar tamanho de roupa ou número do sapato. Com bebê, segurança vem primeiro: corrente, medalha e enfeite ficam longe do berço e das mãozinhas.

Os preços mudam com frequência, então confira o valor atualizado antes de comprar.

## Presente de batizado barato, até R$ 60

Aqui estão as lembranças em conta, ótimas para convidados, primos e tios. Duas delas na mesma sacola, como um livrinho e uma naninha, já formam um presente completo.

${G[0].map(bloco).join('\n')}
## Presente de batizado de R$ 60 a R$ 150

É a faixa com mais opções: terços, álbuns, pelúcias que rezam, joias delicadas e itens do Anjo da Guarda. Costuma ser o ponto certo para amigos próximos e para muitos padrinhos.

${G[1].map(bloco).join('\n')}
## Presente para afilhado no batizado, acima de R$ 150

Para padrinhos, madrinhas e avós que querem marcar a data com algo especial. São presentes para guardar, vestir na cerimônia ou dividir entre duas ou três pessoas.

${G[2].map(bloco).join('\n')}
## Qual Presente Combina com Cada Batizado?

Pense em quem vai ser batizado e no seu papel na festa. A escolha fica bem mais fácil.

### Para a afilhada

Delicadeza e coisas que ela vai querer guardar:

${lista(['B0B1VZNTQ7', 'B07XYCMWB1', 'B08BFFYLH9', 'B0CWRZ194W', 'B07DHS5YXP', '8578604091', 'B0D8B4FS9M'])}

### Para o afilhado

Lembranças de fé e presentes que acompanham o crescimento:

${lista(['B09BV5JKP8', 'B0D77TXZHS', 'B0CWS19TQB', 'B07M8LJPSC', '853763963X', 'B098XRYG89'])}

### Para padrinhos e madrinhas

O seu presente é o que mais vai virar história:

${lista(['B0DSD5MNF2', 'B0F3HG4H7T', 'B0HJYKCNWX', 'B07HQVYRXY', 'B0DMD4DGVN', '8550702781'])}

### Para famílias de outra tradição ou mais discretas

Carinho sem imagem de santo:

${lista(['B07N26NZMG', 'B07X9JN4X6', 'B088H6T1MS', 'B0CGG1QK3D', 'B0F9FJCV7B'])}

## Vale a Pena Dar um Presente Religioso no Batizado?

Vale, desde que combine com a família. O batismo é um sacramento, e um terço, uma Bíblia infantil ou uma imagem do Anjo da Guarda costumam ser recebidos com emoção. São coisas que muitas vezes a pessoa não compraria para si.

Se os pais são mais discretos, vá de lembrança: álbum, porta-retrato, cofrinho ou o kit de pegada. E se a igreja da família não usa imagens, prefira um livro de histórias bíblicas ou algo prático.

## Como Embrulhar e Entregar

Branco, creme e um toque de dourado combinam com a data. Uma caixa simples com fita de cetim já deixa tudo bonito.

O que faz diferença mesmo é um cartão escrito à mão. Coloque o nome da criança, a data e um desejo para a vida dela. Os pais costumam guardar o cartão junto com o presente, e um dia ela vai ler.

Se possível, entregue com calma, antes da festa encher. Presente de batizado merece um abraço sem pressa.

## Perguntas Frequentes

### Presente de batizado: o que dar?

Os mais tradicionais são terço, Bíblia infantil, medalha ou imagem do Anjo da Guarda, joia delicada e a roupa da cerimônia. Álbuns e cofrinhos também são ótimos.

### O que a madrinha dá de presente no batizado?

Muitas famílias deixam com a madrinha a roupa branca, o terço ou uma primeira joia. Como o costume muda de casa para casa, combine antes com os pais.

### O que o padrinho dá no batizado?

Em muitos lugares o padrinho leva a vela do batismo. Para presentear, pode escolher a cruz de parede, o cofrinho com o primeiro depósito ou um terço.

### Qual presente dar para afilhado no batizado?

Algo que dure: cruz para o quarto, Bíblia com dedicatória, ursinho que reza ou uma caixa de memórias para abrir quando ele crescer.

### Qual é um presente de batizado barato?

A Bíblia do bebê, a caixa de livrinhos bíblicos, a almofada de Nossa Senhora e a luminária de cristal ficam entre as opções mais em conta da lista.

### Precisa levar presente no batizado sendo só convidado?

Não é obrigação, mas é um gesto bonito. Um livrinho com dedicatória ou uma naninha já mostram que você celebrou junto.

### Quanto gastar em presente para batizado?

Neste guia há ideias a partir de cerca de R$ 10 até pouco mais de R$ 300. Escolha de acordo com a sua proximidade e o seu orçamento.

## Um Presente de Batizado para Guardar a Vida Toda

Daqui a muitos anos, a criança vai abrir uma caixa e encontrar o terço, o álbum ou o seu cartão. E alguém vai contar que você estava lá. É isso que faz o presente valer.

Se quiser mais inspiração, veja o nosso guia de presente para maternidade, bom para acompanhar a chegada do bebê, e o de presente para menino de 3 anos, para afilhados que já correm pela casa. Há também as ideias de presente barato e de presente para casa.
`;
const dirp = path.join(raiz, 'conteudo', 'posts', SLUG);
fs.mkdirSync(dirp, { recursive: true });
fs.writeFileSync(path.join(dirp, 'artigo.md'), texto);
const CORES = ['pessego', 'lavanda', 'rosa'];
const produtos = T.map((t, i) => {
  const a = t[0], loja = { url: `https://www.amazon.com.br/dp/${a}?tag=oquedar09-20`, preco: preco(a), verificado: HOJE };
  if (nota(a)) { loja.nota = nota(a); loja.avaliacoes = aval(a); }
  return { nome: t[2], img: `imagens/posts/${SLUG}/${t[1]}.webp`, alt: t[6], cheia: false, cor: CORES[i % 3], perfil: t[3].split(','), pros: t[4].split(';'), contras: [t[5]], lojas: { amazon: loja } };
});
// capa indicada pela A.G. (Magnific), recortada em 3:2 com extras/capa.js (y0 0.6)
const capa = { src: `imagens/capa-${SLUG}.webp`, alt: 'Mãos segurando o pé do bebê com uma cruz delicada e roupa branca de renda, ideias de presente de batizado', largura: 1400, altura: 933, credito: 'Magnific' };
const post = {
  slug: SLUG, status: 'agendado', data: '2026-12-25', publicar: '2026-12-25T07:00:00-03:00',
  titulo: 'Presente de batizado: o que dar, com 39 ideias',
  titleTagCompleto: 'Presente de batizado: o que dar ao afilhado (39 ideias)',
  desc: 'Presente de batizado para afilhado ou afilhada: terços, Bíblias infantis, joias, pelúcias que rezam e lembranças para guardar a vida toda.',
  palavraChave: 'presente de batizado',
  categorias: ['ocasiao', 'idade'], cat: 'Ocasião', trilha: 'ocasiao', trilhaAtual: 'Batizado', cor: 'lavanda', pre: 'bat-',
  capa, cartao: capa,
  fatos: [['39 ideias', 'de presente para batizado de menino e menina'], ['3 faixas de preço', 'até R$ 60, de R$ 60 a R$ 150 e acima de R$ 150'], ['Preços da Amazon', 'conferidos em 10/12/2026']],
  pouco: [[idx('B0DSD5MNF2') - 1, 'Mais tradicional', 'Terço com caixinha e a oração do Anjo da Guarda.'], [idx('6556178292') - 1, 'Melhor custo', 'A primeira Bíblia, fofinha, por cerca de R$ 10.'], [idx('8550702781') - 1, 'Para guardar', 'Livro do bebê com pop-ups e espaço para as fotos.']],
  posNemTodo: null,
  marcas: ['ter um pouco de você dentro', 'um cartão escrito à mão'],
  links: [['presente para maternidade', 'presente-para-maternidade.html'], ['presente para menino de 3 anos', 'melhor-presente-menino-3-anos.html'], ['presente barato', 'presente-barato.html'], ['presente para casa', 'presente-para-casa.html']],
  produtos,
};
fs.writeFileSync(path.join(dirp, 'post.json'), JSON.stringify(post, null, 2));
const orig = path.join(raiz, '_originais-imagens', 'batizado'); fs.mkdirSync(orig, { recursive: true });
const HEX = { pessego: '#FFD8C9', lavanda: '#E3DBFA', rosa: '#FAD3E0' };
fs.writeFileSync(path.join(__dirname, 'batizado-recorte-v2.json'), JSON.stringify(T.map((t, i) => ({ de: t[1] + '.jpg', para: t[1] + '.webp', modo: t[7] || 'auto', largura: 900, cor: HEX[CORES[i % 3]] }))));
(async () => {
  for (const t of T) { const d = path.join(orig, t[1] + '.jpg'); if (!fs.existsSync(d)) { const u = (F[t[0]].img || FI[t[0]].img).replace(/\._[^/]*$/, '._AC_SL1000_.jpg'); const r = await fetch(u); if (!r.ok) throw new Error('foto ' + t[0] + ' ' + r.status); fs.writeFileSync(d, Buffer.from(await r.arrayBuffer())); } }
  console.log('fotos ok', produtos.length, G.map(g => g.length), 'meta', post.desc.length, 'title', post.titleTagCompleto.length, 'h1', post.titulo.length, 'palavras', texto.split(/\s+/).length, 'kw', texto.toLowerCase().split('presente de batizado').length - 1, 'marcas', post.marcas.map(m => texto.includes(m)), 'links', post.links.map(l => texto.includes(l[0])));
})();
