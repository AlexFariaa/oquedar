// Gera conteudo/pesquisas/namorado-candidatos.html e _fonte-layout/pesquisa-namorado-candidatos.json (Amazon, 29/11/2026), post de Natal para namorado
const fs=require('fs');
const G=[["Até R$ 100",[
["B000YKMIVK","Havaianas Brasil chinelo de dedo masculino",36.74,4.8,28500,"61C29XgjRKL"],
["B0BVBRKVPS","Puma kit 9 pares de meias invisíveis",50.3,4.7,1400,"71WXWRwhE4L"],
["B0F89VV1YS","MODUS garrafa térmica de inox",59.56,4.8,2300,"61XlEtHpMzL"],
["B07WQQ92XH","Tramontina kit para churrasco",59.99,4.8,875,"71VMZEHChGL"],
["B075Y72PHZ","Mochila Lenovo B210 para notebook",61.62,4.8,37600,"6157zAcYYVL"],
["B0CXF6JYP5","QOD Barber Shop kit Triple Pack (pomada e barba)",61.65,4.6,523,"51eqZ8P4VkL"],
["B0BM3F11JX","Cinto masculino dupla face em couro legítimo",76.08,4.8,179,"61k7-7C2cJL"],
["B085YDLGFR","I2GO caixa de som Bluetooth Essential Sound Go",79.9,4.5,11700,"71OoV05kdyL"],
["B079Y8XFNN","Stanley copo de cerveja isolado",84.99,4.8,40800,"418Jl3VqBPL"],
["B07DP2S4PC","Mondial Super Groom aparador de pelos",89.01,4.7,50000,"61H70XOtzkL"],
["B0F2N7L7HQ","Romantic Crown mochila masculina",94.2,4.8,2700,"613o1RrqyAL"],
["B000P22TIY","Nautica Voyage perfume masculino 100 ml",98,4.6,143800,"71uVZjjGYrL"]]],
["R$ 100 a 200",[
["B000GAWSDG","Casio F-91W relógio digital",108.3,4.8,38800,"51mu4w1lJwL"],
["B0BTYCRJSS","soundcore P20i (Anker) fone Bluetooth",114,4.6,119400,"51Ze-SzYKFL"],
["B0CGR37DNX","Stanley copo térmico Pilsner",115,4.9,2400,"41BNPGsoZvL"],
["B0C2J8DQC1","Philips OneBlade barbeador e aparador",120.6,4.7,14000,"71QS7WTTChL"],
["B0FN5DD149","Philips aparador e barbeador elétrico",129,4.7,2100,"71oDl7NmgaL"],
["B07K8Q5W7D","Casio MW240 relógio masculino",139.06,4.6,1300,"61Q90GIiqLL"],
["B000W9I8Q2","Versace Blue Jeans perfume masculino 75 ml",141.66,4.5,5400,"71pg86KZ7AL"],
["B089ZNL73B","Massageador manual de alta performance",148.75,4.6,1100,"51YxXbwbjpL"],
["B09MGCFHDK","Lacoste toalha de banho Heritage em algodão",149.98,4.6,2000,"81GKCzvDBmL"],
["B08JD6FLQ4","Don Alcides kit guarda de barba",160.66,4.7,210,"6130u-lwhrL"],
["B0CRTYZG5C","soundcore P30i (Anker) fone Bluetooth com ANC",179.55,4.7,47400,"51sd+DRfpXL"],
["B0DWFQCY3V","Huawei Band 10 smartwatch",179.55,4.8,6100,"619yH8oZ2EL"],
["B0CVCLGV1W","Samsung Galaxy Fit3 pulseira inteligente",185.25,4.8,14300,"61o3-pf41tL"]]],
["R$ 200 a 300",[
["B0B8TQ7YRW","Lattafa Asad Eau de Parfum 100 ml",199.5,4.6,30500,"61gxV0Gl6hL"],
["B0DFZPR9Z4","Redmi Watch 5 Active smartwatch",215.1,4.7,17900,"61iOQG77hxL"],
["B00M3IFUMK","Armaf Club de Nuit Intense masculino",238,4.6,76400,"51soMCNMKIL"],
["B0B2KVCKK1","Stanley caneca térmica de cerveja",239.9,4.9,13200,"51spAci6SQL"],
["B0C3HCD34R","soundcore Q20i (Anker) headphone com ANC",265.05,4.8,80500,"61jqXNOLCbL"],
["B09FKWS793","MIFA A90 caixa de som Bluetooth",266.44,4.7,7400,"61+pHP685TL"]]]];
let n=0;const J={data:'2026-11-29',formato:'[n, asin, nome, preço, nota, avaliações, imagem]',grupos:[]};
let h='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Namorado: candidatos</title><style>body{font-family:system-ui,sans-serif;background:#F4F2F0;color:#1C1A1F;margin:0;padding:24px 16px 60px}main{max-width:1200px;margin:auto}h2{margin:36px 0 12px;font-size:20px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.c{position:relative;background:#fff;border-radius:14px;padding:12px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px}.c img{width:100%;height:170px;object-fit:contain}.c b{font-size:14px;line-height:1.3}.p{font-weight:700}.s{font-size:13px;color:#666}.n{position:absolute;top:8px;left:8px;background:#1C1A1F;color:#fff;border-radius:99px;padding:2px 9px;font-size:13px;font-weight:700}</style><main><h1>Presente de Natal para namorado: candidatos</h1><p>Amazon, 29/11/2026. Clique no card para abrir. Me diga os 20 números que quer (de R$ 35 a 300, distribuídos pelas faixas). Sem jogos, LEGO, mouse e teclado. Nenhum repete produto de post já feito.</p>';
for(const [t,L] of G){h+=`<h2>${t}</h2><div class="g">`;J.grupos.push([t,[]]);for(const [a,nm,p,r,v,img] of L){n++;J.grupos.at(-1)[1].push([n,a,nm,p,r,v,img]);h+=`<a class="c" href="https://www.amazon.com.br/dp/${a}" target="_blank" rel="noopener"><span class="n">${n}</span><img loading="lazy" src="https://m.media-amazon.com/images/I/${img}._AC_SL300_.jpg" alt=""><b>${nm}</b><span class="p">R$ ${p.toFixed(2).replace('.',',')}</span><span class="s">${r} ★ (${v})</span></a>`}h+='</div>'}
fs.writeFileSync('conteudo/pesquisas/namorado-candidatos.html',h);fs.writeFileSync('_fonte-layout/pesquisa-namorado-candidatos.json',JSON.stringify(J,null,1));console.log(n)
