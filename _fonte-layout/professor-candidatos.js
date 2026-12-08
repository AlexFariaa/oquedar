// Gera conteudo/pesquisas/professor-candidatos.html e _fonte-layout/pesquisa-professor-candidatos.json (Mercado Livre, 07/12/2026). Amazon bloqueada para o navegador nesta data.
const fs=require('fs');
// [nome, preço (reais, sem centavos), nota, vendidos, caminho no Mercado Livre, imagem]
const D=`Agenda 2027 executiva diária em couro|39|4.9|10 mil|/agenda-2027-executiva-diaria-couro-anual-planner-344-folhas/up/MLBU4654287575|883246-MLB114590438722_082026
Agenda 2027 Calmfy capa dura marrom|32|5.0|500|/agenda-diaria-executiva-2027-planner-diario-caderno-de-anotacoes-capa-dura-couro-344-folhas-calmfy-marrom/p/MLB79167628|937927-MLA116000503354_092026
Caderno argolado Cícero 17x24 preto|144|4.8|100|/caderno-criativo-argolado-cicero-100-folhas-pautadas-preto-17x24-cm/p/MLB26688318|770248-MLA99967160439_112025
Caderno Cícero Duo pautado e pontado|94|5.0|50|/caderno-organizador-duo-cicero-pautado-pontado-17-x-24cm-cor-classicapreta/p/MLB28818513|712677-MLA99502268046_112025
Caneta Crown Sigma com estojo|77|4.9|500|/caneta-crown-esferografica-sigma-estojo-p-presente-cor-da-tinta-azul-cor-do-exterior-preto/p/MLB27857340|693184-MLA95527920136_102025
Caneta Crown Best Seller Collection|92|4.8|100|/caneta-crown-best-seller-collection-yw19966/up/MLBU778428982|978657-MLB119481476201_102026
Estojo Stabilo Point 88 pastel, 8 cores|95|4.9|500|/estojo-caneta-stabilo-cor-pastel-point-88-8-cores-diversas/p/MLB23975320|956476-MLA99533130094_122025
Stabilo Pointball retrátil, estojo 6 cores|139|4.9|100|/caneta-esferografica-stabilo-pointball-05mm-retratil-estojo-6-cores/p/MLB43842655|863262-MLA80688429864_112024
Livro Pedagogia da autonomia (Paulo Freire)|36|4.9|1000|/livro-pedagogia-da-autonomia-saberes-necessarios-pratica-educativa-de-freire-paulo-editorial-editora-paz-e-terra-ltda-capa-mole-em-portugues-2019/p/MLB19407153|791702-MLU50709618804_072022
Pedagogia da autonomia, edição especial capa dura|59|4.9|100|/pedagogia-da-autonomia-edicao-especial-freire-paulo-grupo-editorial-record-capa-dura/p/MLB19406183|954396-MLA112270282790_062026
Garrafa Stanley Quick Flip 710 ml|138|4.9|50 mil|/garrafa-termica-quick-flip-stanley-710ml-go-bottle-branco-cor-polar/p/MLB24221867|699984-MLA119782608699_102026
Garrafa Stanley AeroLight Flip Straw 473 ml|161|4.9|5 mil|/garrafa-termica-stanley-aerolight-flip-straw-rose-quartz-473ml/p/MLB51033009|841106-MLA112638460346_062026
Trio Granado Terrapeutics Gengibre|109|4.9|1000|/granado-terrapeutics-trio-gengibre-revigorante/p/MLB61658567|627901-MLA96669333392_112025
Kit Granado creme de mãos e colônia Castanha|64|4.9|100|/kit-duo-linha-suavidade-creme-de-maos-castanha-do-brasil-50ml-colonia-bergamota-e-flor-de-laranjeira-10ml/p/MLB67071560|690082-MLA118088116808_102026
Kit difusor de porcelana capim-limão e lavanda|74|4.9|500|/kit-presente-difusor-porcelana-capim-limao-lavanda-francesa/p/MLB19912946|908885-MLA99351163640_112025
Kit difusor Via Aroma flor de cerejeira|69|4.8|1000|/kit-presente-difusor-aromatizador-porcelana-via-aroma-fragrancia-flor-de-cerejeira-e-vanilla/p/MLB29592893|852390-MLA99934731141_112025
Kit chá degustação 4 latas|129|4.9|50|/kit-cha-degustacao-presente-gourmet-selecao-especial-4-latas-100g/p/MLB51702139|789602-MLA86795442455_062025
Caixa de chá em MDF com infusor e caneca|122|4.7|100|/kit-caixa-de-cha-mdf-8-chas-infusor-de-inox-caneca/up/MLBU775197103|958859-MLB114505540183_072026
Cesta de café premium com caneca e doces|99|4.9|100|/cesta-cafe-premium-caneca-pao-de-mel-trufa-presente/up/MLBU4265667800|647811-MLB113073875560_072026
Kit café em grãos, moedor e moka italiana|143|4.7|50|/MLB-6184994538-kit-cafe-torrado-em-gros-e-moedor-eletrico-e-moka-italiana-_JM|691817-MLB118564286480_102026
Lindt Lindor sortidos 200 g|163|5.0|25|/caixa-de-bombons-lindt-lindor-sortidos-200g-16unid/p/MLB2075735604|671586-MLB116144551739_082026
Lindt Lindor caixa presente 75 g|63|4.7|1000|/bombom-chocolate-ao-leite-cremoso-lindor-lindt-caixa-presente-75g/p/MLB17847098|937204-MLA74782389871_022024
Luminária de mesa LED sem fio TopyHome|32|4.7|1000|/luminaria-abajur-mesa-led-touch-sem-fio-marca-topyhome-3-modos-dimerizavel-fio-recarregavel-candeeiro-quarto-sala-escritorio-decoracao-preto/p/MLB75731139|621802-MLA116179354886_092026
Bolsa executiva para notebook 15,6 pol|130|4.9|1000|/bolsa-executiva-feminina-pasta-para-notebook-156-couro-eco/up/MLBU3389075763|906328-MLB91290357923_082025
Organizador de mesa em bambu|44|5.0|50|/organizador-de-mesa-bambu-multiuso-maquiagem-acessorios/up/MLBU3367960558|797490-MLB101688761382_122025
Apoio de leitura em madeira para livro e tablet|129|4.6|1000|/apoio-de-leitura-para-livro-e-tablet-ajustavel-de-madeira-marrom/p/MLB53448720|838325-MLA95961393729_102025
Almofada de leitura com apoio para as costas|158|4.8|100|/MLB-7676176462-almofada-leitura-cama-travesseiro-apoio-costas-ergonmico-_JM|944645-MLB117989494115_092026
Caixa de som JBL Go 5|369|4.9|1000|/caixa-som-jbl-go-5-bluetooth-portatil-original-prova-dagua/up/MLBU4022920869|995974-MLB112649325583_062026
Kindle 11ª geração 16 GB|951|4.9|5 mil|/amazon-kindle-11-geracao-2024-leitor-digital-tela-6-polegadas-300-ppi-16-gb-preto/p/MLB43661868|934311-MLA117775053303_092026`
.split('\n').map(l=>l.split('|')).map(([n,p,r,v,u,i])=>({n,p:+p,r,v,u:'https://www.mercadolivre.com.br'+u,i:`https://http2.mlstatic.com/D_Q_NP_2X_${i}-E.webp`}));
const G=[['Até R$ 100',d=>d.p<=100],['R$ 100 a 200',d=>d.p>100&&d.p<=200],['Acima de R$ 200',d=>d.p>200]];
let n=0;const J={data:'2026-12-07',loja:'Mercado Livre',grupos:[]};
let h='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Professor: candidatos</title><style>body{font-family:system-ui,sans-serif;background:#F4F2F0;color:#1C1A1F;margin:0;padding:24px 16px 60px}main{max-width:1200px;margin:auto}h2{margin:36px 0 12px;font-size:20px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.c{position:relative;background:#fff;border-radius:14px;padding:12px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px}.c img{width:100%;height:170px;object-fit:contain}.c b{font-size:14px;line-height:1.3}.p{font-weight:700}.s{font-size:13px;color:#666}.n{position:absolute;top:8px;left:8px;background:#1C1A1F;color:#fff;border-radius:99px;padding:2px 9px;font-size:13px;font-weight:700}</style><main><h1>Presente para professor: candidatos</h1><p>Mercado Livre, 07/12/2026. Preços sem os centavos. Clique no card para abrir. Me diga os 20 números que quer.</p>';
for(const [t,f] of G){h+=`<h2>${t}</h2><div class="g">`;const g=[];for(const d of D.filter(f).sort((a,b)=>a.p-b.p)){n++;g.push({num:n,...d});h+=`<a class="c" href="${d.u}" target="_blank" rel="noopener"><span class="n">${n}</span><img loading="lazy" src="${d.i}" alt=""><b>${d.n}</b><span class="p">R$ ${d.p}</span><span class="s">${d.r} ★ · +${d.v} vendidos</span></a>`}h+='</div>';J.grupos.push([t,g])}
fs.writeFileSync('conteudo/pesquisas/professor-candidatos.html',h+'</main></html>');
fs.writeFileSync('_fonte-layout/pesquisa-professor-candidatos.json',JSON.stringify(J,null,1));
console.log(n,J.grupos.map(g=>g[1].length));
