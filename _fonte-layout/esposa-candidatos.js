// Gera conteudo/pesquisas/esposa-candidatos.html e o JSON (Amazon via Playwright, 08/12/2026). Uso: node _fonte-layout/esposa-candidatos.js <R.json>
const fs=require('fs');
const all={};for(const r of Object.values(require(process.argv[2])))for(const x of r)if(!all[x.a]||x.p)all[x.a]=x;
const L=`B0GL4H337K|Conjunto colar e brincos ponto de luz
B0DK9Y69SM|Colar de zircônia azul Coração do Oceano
B097YTKJG5|Bolsa tiracolo Calvin Klein
B07D6K7282|Rosa encantada da Bela e a Fera na cúpula
B07V473J89|Caixa de música para esposa
B0FKFW7G4L|Conjunto de pijama de cetim 5 peças
B0BXD49VMX|Cesta de presente azul para mulher
B0FMY1RZ61|Kit presente girassol 9 peças
B0G63QTWRW|Cesta spa céu estrelado com colar
B0D4LZ9TP6|Kit 15 bombas de banho
B095PXP76W|Kit Victoria’s Secret Bare Vanilla
B0CMYP5VJ1|Kit presente Natura Essencial
B07XDKDV43|Colar Rommanel
B0F639RXFT|Pulseira Swarovski
B07CJDP3LP|Relógio Michael Kors feminino
B09C8VNWBP|Perfume Lattafa Yara
B008SBKTZ4|Perfume La Vie est Belle
B08DHW4CT9|Perfume My Way Giorgio Armani
B08BT5M9QC|Nécessaire Kipling
B0D2MN6J9B|Porta-joias Kendal
B08HZFHGTS|Óculos de sol Ray-Ban
B0DJCFZWMB|Pijama Victoria’s Secret
B07ZK5J1BQ|Prancha Philips ThermoProtect
B07F6LX5CC|Modelador de cachos Taiff Curves
B0GRCKS9Z3|Escova secadora Taiff Tourmaline
B0H2L7Z279|Massageador de pescoço e ombros
B0FDHS48C5|Tábua de frios LUMAI
B099ZJQXMF|Cafeteira Nespresso Essenza Mini
B0CVCF2J9Q|Smartwatch Samsung Galaxy Fit3
B0C3V5X3QT|Fone JBL Tune 520BT
B09Q4L157D|LEGO Orquídea
B0BGQL5B3Q|LEGO Buquê de flores silvestres
B0BX8V5SDW|Câmera Instax Mini 12
B0G4SMGD8C|Kindle 16 GB
B081Z6FQSW|Vitrola Chrome com Bluetooth`.split('\n').map(l=>l.split('|'));
const D=[];for(const [a,n] of L){const x=all[a];if(!x||!x.p){console.error('sem dado',a,n);continue}D.push({asin:a,n,p:Math.floor(+x.p.replace(/[^\d,]/g,'').replace(',','.')),r:x.r,v:+x.v,u:'https://www.amazon.com.br/dp/'+a,i:x.i})}
const G=[['Até R$ 250',d=>d.p<=250],['R$ 250 a 500',d=>d.p>250&&d.p<=500],['Acima de R$ 500',d=>d.p>500]];
let n=0;const J={data:'2026-12-08',loja:'Amazon',grupos:[]};
let h=fs.readFileSync('conteudo/pesquisas/marido-candidatos.html','utf8').split('<h2>')[0].replace(/marido/g,'esposa').replace(/<p>.*<\/p>$/,'<p>Amazon, 08/12/2026. Preços sem os centavos. Clique no card para abrir. Os 35 do post, já com as suas trocas.</p>');
for(const [t,f] of G){h+=`<h2>${t}</h2><div class="g">`;const g=[];for(const d of D.filter(f).sort((a,b)=>a.p-b.p)){n++;g.push({num:n,...d});h+=`<a class="c" href="${d.u}" target="_blank" rel="noopener"><span class="n">${n}</span><img loading="lazy" src="${d.i}" alt=""><b>${d.n}</b><span class="p">R$ ${d.p}</span><span class="s">${d.r} ★ · ${d.v.toLocaleString('pt-BR')} avaliações</span></a>`}h+='</div>';J.grupos.push([t,g])}
fs.writeFileSync('conteudo/pesquisas/esposa-candidatos.html',h+'</main></html>');
fs.writeFileSync('_fonte-layout/pesquisa-esposa-candidatos.json',JSON.stringify(J,null,1));
console.log(n,J.grupos.map(g=>g[1].length));
