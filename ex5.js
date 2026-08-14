const produtos = [
    {nome: 'Blush', preco: 50},
    {nome: 'Rímel', preco: 90},
    {nome: 'Sombra', preco: 100},
];

const nomes = produtos.map((produto) => produto.nome);

console.log(nomes);
