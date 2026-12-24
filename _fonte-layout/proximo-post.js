// Usado pelo robô "Despertador dos posts": acha o próximo post agendado e espera até a hora dele.
// Teste sem esperar: OQD_AGORA=2026-12-24T05:00:00Z OQD_SEM_ESPERA=1 node _fonte-layout/proximo-post.js
const fs = require('fs'), path = require('path');
const MIN = 60e3, JANELA = 18 * 60 * MIN, MAXIMO = 330 * MIN;
const agora = process.env.OQD_AGORA ? +new Date(process.env.OQD_AGORA) : Date.now();
const dir = path.join(__dirname, '..', 'conteudo', 'posts');
const prox = fs.readdirSync(dir)
  .map(d => path.join(dir, d, 'post.json')).filter(f => fs.existsSync(f))
  .map(f => JSON.parse(fs.readFileSync(f, 'utf8')))
  .filter(p => p.status === 'agendado' && +new Date(p.publicar) > agora)
  .sort((a, b) => new Date(a.publicar) - new Date(b.publicar))[0];
const falta = prox ? +new Date(prox.publicar) + MIN - agora : Infinity;
const acao = falta > JANELA ? 'nada' : falta > MAXIMO ? 'continuar' : 'publicar';
const espera = acao === 'nada' ? 0 : Math.min(falta, MAXIMO);
console.log(prox ? `Próximo post: ${prox.slug} em ${prox.publicar}` : 'Nenhum post agendado.');
console.log(`Ação: ${acao}; espera de ${Math.round(espera / MIN)} min`);
setTimeout(() => {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `acao=${acao}\n`);
}, process.env.OQD_SEM_ESPERA ? 0 : espera);
