// Gera conteudo/pesquisas/chefe-candidatos.html e _fonte-layout/pesquisa-chefe-candidatos.json (Amazon, 30/11/2026), post de presente para chefe (4/12)
const fs=require('fs');
const G=[["Até R$ 100",[
["B08J8JZSZZ","Acrimet organizador de mesa 6 divisórias",33.9,4.8,800,"71m1kWCCLQL"],
["B0F9B4TQVP","Suporte para notebook com cooler duplo",37.98,4.8,819,"61sWhcvub6L"],
["B0FHY18V35","Desk pad 90x40 cm em couro ecológico com porta-copos",43.34,4.7,472,"41J-Sg60zqL"],
["B0HBF87VGW","Agenda 2027 planner executiva semanal",48.5,4.8,396,"51TxBeGRp0L"],
["B08BJ7ZTZM","Carteira slim de couro legítimo (Couro50)",48.86,4.7,887,"81IJB4Ea5GL"],
["B07GYZFKKG","Souza & Cia apoio ergonômico para pés",56.76,4.6,892,"51TXZbIEofL"],
["B0FVYC6672","Jogo de xadrez 3 em 1 magnético (xadrez, damas e gamão)",59.3,4.6,507,"81oD4uUN0zL"],
["B0GWJFCKKD","i2GO power bank 10000 mAh 4 em 1",69.9,4.7,547,"713k3YnJWSL"],
["B004XX1WWU","Azeite Herdade do Esporão Selecção 500 ml",71.77,4.7,538,"61RCqB9YbbL"],
["B08KNDXNNK","Mimo Style moedor de café manual retrô de madeira",74.95,4.6,324,"51uobEiPXXL"],
["B0GC94RH4S","Stanley copo térmico Stacking 2.0 473 ml",84.5,4.8,251,"51jcbhOD7JL"],
["B09ZPMMFGV","Copag baralho Class Elite estojo duplo preto e dourado",89.4,4.8,486,"81OplLjqp3L"],
["B0F93DYN9D","QBuen luminária de mesa LED 5 cores",94.99,4.7,342,"71RBxNQTJOL"],
["B0BW3VHCD5","UGREEN Revodok hub USB-C 5 em 1 com HDMI 4K",97.85,4.6,602,"61ZqgC0Dt2L"],
["8578607783","Livro: As 21 irrefutáveis leis da liderança",26.19,4.8,942,"51MMcp1xQ8L"]]],
["R$ 100 a 200",[
["B0DP3HKGHM","Oster chaleira elétrica inox 2 L",107.9,4.6,531,"51Sz536y4QL"],
["B0C5PG37S3","Coffee Mais kit com 4 cafés especiais em grãos",108.3,4.8,728,"71ytsXKU-kL"],
["B0F62GR5MM","Stanley garrafa térmica AeroLight Transit",119.5,4.7,582,"41tm5QvgFsL"],
["B07YQ6LY2S","Hario V60 Craft kit para passar café",125.82,4.8,4524,"616snCXSKeL"],
["B08LF29R63","Almofada lombar viscoelástica",132.99,4.6,157,"71x3E6CNFOL"],
["B0DBJFFC9Q","Electrolux cafeteira elétrica inox com filtro permanente",135.37,4.6,278,"51ChKt-RIeL"],
["B0GKPLFQSN","WAP Air Flow umidificador de ar digital 3 em 1",170.9,4.6,168,"61DeszJ6VFL"],
["B0D364W7YK","Philco Extreme caixa de som Bluetooth 40 W",179,4.6,666,"61b1bqoBKPL"]]],
["R$ 200 a 300",[
["B0GJ759ZRD","Dell Pro EcoLoop mochila para notebook 14-16 pol, 23 L",218.55,4.9,223,"718kF0oAgkL"],
["B0DJ1QD7SL","Logitech Trackball ERGO M575S mouse sem fio",231.21,4.6,484,"51ncb3XF4ML"],
["B0B2SFNWR3","Parker caneta esferográfica IM (acabamento champanhe)",231.81,4.7,874,"71UKTv9rTQL"],
["B0GR11L1VP","JBL Tune 730BT fone Bluetooth over-ear",246.86,4.8,698,"61dRLHx9tpL"],
["B07BMLBQ5R","Bialetti cafeteira italiana Moka 6 xícaras",279.58,4.9,140,"51GAhfueGeL"],
["B0DZXW5XJ3","Intelbras webcam Full HD 60 fps",208.9,4.7,179,"61F+GF0eAVL"]]]];
let n=0;const J={data:'2026-11-30',formato:'[n, asin, nome, preço, nota, avaliações, imagem]',grupos:[]};
let h='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chefe: candidatos</title><style>body{font-family:system-ui,sans-serif;background:#F4F2F0;color:#1C1A1F;margin:0;padding:24px 16px 60px}main{max-width:1200px;margin:auto}h2{margin:36px 0 12px;font-size:20px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.c{position:relative;background:#fff;border-radius:14px;padding:12px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px}.c img{width:100%;height:170px;object-fit:contain}.c b{font-size:14px;line-height:1.3}.p{font-weight:700}.s{font-size:13px;color:#666}.n{position:absolute;top:8px;left:8px;background:#1C1A1F;color:#fff;border-radius:99px;padding:2px 9px;font-size:13px;font-weight:700}</style><main><h1>Presente para chefe: candidatos</h1><p>Amazon, 30/11/2026. Clique no card para abrir. Me diga os 20 números que quer (de R$ 26 a 232, por faixa). Serve para chefe homem ou mulher: nada de perfume, roupa ou item de tamanho. Nenhum repete produto de post já feito.</p>';
for(const [t,L] of G){h+=`<h2>${t}</h2><div class="g">`;J.grupos.push([t,[]]);for(const [a,nm,p,r,v,img] of L){n++;J.grupos.at(-1)[1].push([n,a,nm,p,r,v,img]);h+=`<a class="c" href="https://www.amazon.com.br/dp/${a}" target="_blank" rel="noopener"><span class="n">${n}</span><img loading="lazy" src="https://m.media-amazon.com/images/I/${img}._AC_SL300_.jpg" alt=""><b>${nm}</b><span class="p">R$ ${p.toFixed(2).replace('.',',')}</span><span class="s">${r} ★ (${v})</span></a>`}h+='</div>'}
fs.writeFileSync('conteudo/pesquisas/chefe-candidatos.html',h);fs.writeFileSync('_fonte-layout/pesquisa-chefe-candidatos.json',JSON.stringify(J,null,1));console.log(n)
