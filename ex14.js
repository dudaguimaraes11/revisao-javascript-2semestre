const produtos = [
    { nome: 'Blush', preco: 50 },
    { nome: 'Rímel', preco: 90 },
    { nome: 'Sombra', preco: 100 },
];

produtos.sort((a, b) => a.preco - b.preco);

console.log(produtos);
