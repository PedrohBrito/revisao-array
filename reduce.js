const itens = [
  { nome: 'Camiseta', preco: 49.90, quantidade: 2 },
  { nome: 'Calça Jeans', preco: 120.00, quantidade: 1 },
  { nome: 'Meias', preco: 15.00, quantidade: 3 }
];

const totalCarrinho = itens.reduce((total, item) => {
    return total + item.preco * item.quantidade;
}, 0)
console.log(totalCarrinho);
