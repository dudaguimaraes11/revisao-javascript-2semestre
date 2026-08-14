const produtos = [
    { id: 1, nome: 'Notebook', preco: 3499.9 },
    { id: 2, nome: 'Smartphone', preco: 1999.0 },
    { id: 3, nome: 'Fone de ouvido', preco: 249.9 },
    { id: 4, nome: 'Teclado mecânico', preco: 399.9 },
    { id: 5, nome: 'Mouse sem fio', preco: 149.9 },
];

const produto = produtos.find((produto) => produto.id === 2);

console.log(produto);
