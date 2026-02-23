const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 150 }
];

const carosApenasNomes = produtos
  .filter(p => p.preco > 100)
  .map(p => p.nome);

console.log(carosApenasNomes); 