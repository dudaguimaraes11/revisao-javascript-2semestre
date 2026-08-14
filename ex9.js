const produtos = [
    { nome: 'Mouse', preco: 80 },
    { nome: 'Teclado', preco: 150 },
    { nome: 'Monitor', preco: 900 },
    { nome: 'Fone', preco: 120 },
];

const produtosBaratos = produtos.filter((produto) => produto.preco < 200);

console.log(produtosBaratos);
