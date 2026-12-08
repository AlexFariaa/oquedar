// Gera conteudo/pesquisas/tech-candidatos.html e _fonte-layout/pesquisa-tech-candidatos.json (Amazon via Playwright, 08/12/2026). Dados da página de busca.
const fs=require('fs');
const R=require(process.argv[2]);
const all={};for(const r of Object.values(R))for(const x of r)all[x.a]=x;
// asin|nome curto
const L=`B0FP9FF295|Mini compressor de ar digital portátil
B0DGK4KN3D|Abridor de vinho elétrico, kit 5 em 1
B0DKWV28CZ|Lanterna tática recarregável
B00V8IMTBG|Alicate multiferramentas Stanley 16 em 1
B0HF1J4CMB|Kit 2 rastreadores para iPhone (chaves e mala)
B0CS3B7MD8|Compressor calibrador de pneus AstroAI
B0DP1VVFLP|Power bank Basike 20000 mAh
B0DZNXQ45X|Carregador sem fio 3 em 1 Basike dobrável
B0H5BQH1ZG|Mini parafusadeira elétrica de precisão
B0156Q085O|Samsung Galaxy SmartTag2
B0C5JMWZC9|Barra de luz para monitor Quntis RGB
B0GM1LSHQF|Fone JBL Tune 530BT
B07QBR4BTN|Aspirador portátil Black+Decker
B094YR4SLJ|Power bank I2GO 20000 mAh ultra rápido
B0CVCLGV1W|Smartwatch Samsung Galaxy Fit3
B0FPNXM7TF|Caixa de som JBL Go Essential 2
B07FN1MZBH|Controle PlayStation DualShock 4
B0D739FJLG|Controle sem fio 8BitDo Ultimate 2C
B085NSXPG4|Termômetro de churrasco ThermoPro 4 sondas
B0DHL93XCN|Fone JBL Wave Beam 2
B0DFZPR9Z4|Smartwatch Redmi Watch 5 Active
B09J1TB35S|Mouse vertical Logitech Lift
B09TBBXC2Z|Compressor automotivo Vonder
B0C1QFVYQJ|Teclado mecânico sem fio Redragon Kumara Pro
B0CV2FLSXB|LEGO Technic Koenigsegg Jesko
B0B6P9J3J5|Barra de luz Quntis Pro+ com controle
B0H1F1VKJT|Caixa de som JBL Go 5
B0C6K2DH73|Mouse Logitech MX Anywhere 3S
B09B8VGCR8|Echo Dot com Alexa
B0FMS7HMNN|LEGO Technic Ford GT40 para adultos
B081Z6FQSW|Vitrola Chrome com Bluetooth
B0F7T2Y46Y|Caixa de som JBL Flip 7
B0FNV6GP6K|Mouse Logitech MX Master 3S
B0G4SL3W21|Kindle 16 GB
B07N3XJ66N|Toca-discos Audio-Technica AT-LP60X`.split('\n').map(l=>l.split('|'));
const D=[];for(const [a,n] of L){const x=all[a];if(!x||!x.p){console.error('sem dado',a,n);continue}D.push({asin:a,n,p:Math.floor(+x.p.replace(/[^\d,]/g,'').replace(',','.')),r:x.r,v:+(x.v||'').replace(/\D/g,''),u:'https://www.amazon.com.br/dp/'+a,i:x.i})}
const G=[['Até R$ 150',d=>d.p<=150],['R$ 150 a 300',d=>d.p>150&&d.p<=300],['Acima de R$ 300',d=>d.p>300]];
let n=0;const J={data:'2026-12-08',loja:'Amazon',grupos:[]};
let h='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tecnológicos para homens: candidatos</title><style>body{font-family:system-ui,sans-serif;background:#F4F2F0;color:#1C1A1F;margin:0;padding:24px 16px 60px}main{max-width:1200px;margin:auto}h2{margin:36px 0 12px;font-size:20px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.c{position:relative;background:#fff;border-radius:14px;padding:12px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px}.c img{width:100%;height:170px;object-fit:contain}.c b{font-size:14px;line-height:1.3}.p{font-weight:700}.s{font-size:13px;color:#666}.n{position:absolute;top:8px;left:8px;background:#1C1A1F;color:#fff;border-radius:99px;padding:2px 9px;font-size:13px;font-weight:700}</style><main><h1>Presentes tecnológicos para homens: candidatos</h1><p>Amazon, 08/12/2026. Preços sem os centavos. Clique no card para abrir. Me diga os 20 números que quer.</p>';
for(const [t,f] of G){h+=`<h2>${t}</h2><div class="g">`;const g=[];for(const d of D.filter(f).sort((a,b)=>a.p-b.p)){n++;g.push({num:n,...d});h+=`<a class="c" href="${d.u}" target="_blank" rel="noopener"><span class="n">${n}</span><img loading="lazy" src="${d.i}" alt=""><b>${d.n}</b><span class="p">R$ ${d.p}</span><span class="s">${d.r} ★ · ${d.v.toLocaleString('pt-BR')} avaliações</span></a>`}h+='</div>';J.grupos.push([t,g])}
fs.writeFileSync('conteudo/pesquisas/tech-candidatos.html',h+'</main></html>');
fs.writeFileSync('_fonte-layout/pesquisa-tech-candidatos.json',JSON.stringify(J,null,1));
console.log(n,J.grupos.map(g=>g[1].length));
