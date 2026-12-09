// Converte "R$ 1.234,56" em 1234 (sem centavos). Usado nas listas de candidatos.
module.exports = t => {
  const m = String(t).split('.').join('').match(/[0-9]+(,[0-9]+)?/);
  return m ? Math.floor(parseFloat(m[0].replace(',', '.'))) : 0;
};
