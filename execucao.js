import { AbrigoAnimais } from './src/abrigo-animais.js';

const abrigo = new AbrigoAnimais();

console.log(
  'Teste válido:',
  abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo')
);

console.log(
  'Teste animal inválido:',
  abrigo.encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu')
);

console.log(
  'Teste brinquedo inválido:',
  abrigo.encontraPessoas('RATO,CHAVE', 'RATO,BOLA', 'Rex')
);

const resultado = new AbrigoAnimais().encontraPessoas(
  'RATO,BOLA',
  'RATO,NOVELO',
  'Rex,Fofo'
);

console.log(resultado);

