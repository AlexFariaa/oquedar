// Gera conteudo/pesquisas/amiga-candidatos.html e _fonte-layout/pesquisa-amiga-candidatos.json (Amazon, 29/11/2026)
const fs=require('fs');
const G=[
['Até R$ 100',[
['B0DBRQGLP3','Fran by Franciny Ehlke kit Glosslicious, 3 glosses',41.90,4.7,1000,'61Cp6-CxJZL'],
['B0FBSLDV6Y','Fran Love kit gloss labial e lápis labial',42.90,4.6,797,'51XcARdxbML'],
['6556896624','Planner Meu plano perfeito, sem data',43.47,4.8,1100,'91vCozhrBzL'],
['B0FWM2QJR4','Granado kit Terrapeutics mix de sabonetes',54.99,4.6,42,'61VcosVyaAL'],
['B0DH6PGW8R','Maleta porta-joias Elegance com interior em veludo',56.90,4.6,260,'61ghEPn0HTL'],
['B07ST327TG','Kit aromatizador elétrico de ambiente com essência',61.74,4.7,769,'51HZamG6lnL'],
['B08ZL4QMBF','Jogo 6 taças para gin tônica 600 ml',64.40,4.8,7948,'61r8W2Zj4+L'],
['B0CZ16C5V8','Océane nécessaire Rosê Puffer',68.51,4.8,246,'41LfyckadjL'],
['B07SSMCZ7Z','Granado colônia Terrapeutics cardamomo',70.30,4.7,3300,'51vDem8tXLL'],
['0001832395','Kit livros É assim que acaba + É assim que começa',75.04,4.8,50,'61l+wHGy5gL'],
['B0FH2WG23Z','Jogo Love Letter (2ª edição), Asmodee',79.99,4.9,50,'71HL1ONmRKL'],
['B0CHN4T3TM','Mini maleta de maquiagem Femme, 12 itens',92.55,4.8,99,'61mAGj9mIiL'],
['B0FQPMHQVJ','Porta-joias Luxury 3 camadas com gavetas',93.95,4.6,142,'51SWmx1BXDL'],
['B0BN318ZY7','Jogo de cartas Decisões de Merda, Buró',96.90,4.7,506,'61TNwliu98L'],
['B08KGPWC1J','Bolsa transversal de couro legítimo Mariart',98.53,4.8,768,'81b5ztLkPxL'],
['B0CX2624CZ','Océane nécessaire Best Travel',99.90,4.8,345,'51Ks08VJM7L']]],
['R$ 100 a 200',[
['B0FB48QWP2','Pijama feminino fleece longo peludinho',103.64,4.8,52,'51agz5XaXYL'],
['B08QV7JZTP','Kit Ruby Skin skincare Ruby Rose com esponja facial',119.97,4.6,161,'71Q0VSu-UhL'],
['B0BTHRMZV4','Stanley copo Quencher 887 ml',120.71,4.8,4700,'41qy2CI4YsL'],
['B0D1GLGR6S','GA.MA Italy escova secadora Eleganza',123.40,4.7,904,'512yOl4RzdL'],
['B089LSCSVY','Jogo FDP - Foi de Propósito, Buró',129.90,4.8,2300,'71nn4-sk9QL'],
['B08ZL9RD9G','Natura presente Tododia Algodão',142.30,4.8,50,'51YXs1uQvCL'],
['B0DB1753RZ','soundcore caixa de som bluetooth portátil',158.65,4.8,14900,'61oddMi2Y6L'],
['B0G3XVV4SY',"L'Occitane creme para as mãos Karité 150 ml",192.94,4.7,655,'41V6y2KtXgL'],
['B08KJB8C9Y','Bolsa de couro Mariart Rosalina, alça transversal',195.40,4.8,280,'81ZsE01N9tL']]],
['R$ 200 a 300',[
['B09G9N3K78','Kit de manicure FAMILIFE em estojo',205.32,4.6,6900,'71VBr3SaRqL'],
['B09S6JKB52','SKIN1004 Centella kit de viagem skincare',226.10,4.6,3700,'81ZIWBosabL'],
['B0CX5D3MZ9','JBL Go 4 caixa de som bluetooth',242.01,4.9,3500,'71MR9x8A2iL'],
['B07CLG64HS','Body & Earth cesta spa de lavanda, 4 peças',255.45,4.6,6600,'71BT-MXi99L'],
['B004Z79JWE','Kit Wella cronograma capilar Fios Perfeitos',269.80,4.8,1300,'51ycCyqa-JL']]]];
let n=0;const J={data:'2026-11-29',formato:'[n, asin, nome, preço, nota, avaliações, imagem]',grupos:[]};
let h='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Amiga: candidatos</title><style>body{font-family:system-ui,sans-serif;background:#F4F2F0;color:#1C1A1F;margin:0;padding:24px 16px 60px}main{max-width:1200px;margin:auto}h2{margin:36px 0 12px;font-size:20px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.c{position:relative;background:#fff;border-radius:14px;padding:12px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px}.c img{width:100%;height:170px;object-fit:contain}.c b{font-size:14px;line-height:1.3}.p{font-weight:700}.s{font-size:13px;color:#666}.n{position:absolute;top:8px;left:8px;background:#1C1A1F;color:#fff;border-radius:99px;padding:2px 9px;font-size:13px;font-weight:700}</style><main><h1>Presente de Natal para amiga: candidatos</h1><p>Amazon, 29/11/2026. Clique no card para abrir. Me diga os 20 números que quer (de R$ 40 a 300, distribuídos pelas faixas).</p>';
for(const [t,L] of G){h+=`<h2>${t}</h2><div class="g">`;J.grupos.push([t,[]]);for(const [a,nm,p,r,v,img] of L){n++;J.grupos.at(-1)[1].push([n,a,nm,p,r,v,img]);h+=`<a class="c" href="https://www.amazon.com.br/dp/${a}" target="_blank" rel="noopener"><span class="n">${n}</span><img loading="lazy" src="https://m.media-amazon.com/images/I/${img}._AC_SL300_.jpg" alt=""><b>${nm}</b><span class="p">R$ ${p.toFixed(2).replace('.',',')}</span><span class="s">${r} ★ (${v})</span></a>`}h+='</div>'}
fs.writeFileSync('conteudo/pesquisas/amiga-candidatos.html',h);fs.writeFileSync('_fonte-layout/pesquisa-amiga-candidatos.json',JSON.stringify(J,null,1));console.log(n)
