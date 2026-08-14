const produtos = [
    { id: 1, nome: 'Mouse', preco: 80 },
    { id: 2, nome: 'Teclado', preco: 150 },
    { id: 3, nome: 'Monitor', preco: 900 },
    { id: 4, nome: 'Fone', preco: 120 },
    { id: 5, nome: 'Webcam', preco: 200 },
];

// a) Use filter() para selecionar produtos com preço menor que 200.

const produtosBaratos = produtos.filter((produto) => produto.preco < 200);

console.log(produtosBaratos);

// b) Use sort() para ordenar esses produtos do mais barato para o mais caro.

produtos.sort((a, b) => a.preco - b.preco);

console.log(produtos);

// c) Use map() para mostrar somente os nomes dos produtos.

const nomes = produtos.map((produto) => produto.nome);

console.log(nomes);

// d) Use find() para encontrar o produto de id 5.

const produto = produtos.find((produto) => produto.id === 5);

console.log(produto);
