const filmes = [
    { id: 1, titulo: 'Shrek', ano: 2001, genero: 'Comédia' },
    { id: 2, titulo: 'Toy Story', ano: 1995, genero: 'Animação' },
    { id: 3, titulo: 'Vingadores', ano: 2012, genero: 'Ação' },
    { id: 4, titulo: 'Homem-Aranha', ano: 2002, genero: 'Ação' },
    { id: 5, titulo: 'Batman', ano: 2008, genero: 'Ação' },
    { id: 6, titulo: 'Frozen', ano: 2013, genero: 'Animação' },
];

// a) Use filter() para mostrar somente os filmes de "Ação".

const filmesAcao = filmes.filter((filme) => filme.genero === 'Ação');

console.log(filmesAcao);

// b) Use filter() para mostrar somente os filmes lançados depois de 2000.

const filmesApos2000 = filmes.filter((filme) => filme.ano >= 2000);

console.log(filmesApos2000);

// c) Use sort() para ordenar os filmes pelo ano, do mais antigo para o mais recente.

filmes.sort((a, b) => a.ano - b.ano);

console.log(filmes);

// d) Use map() para mostrar somente os títulos.

const titulos = filmes.map((filme) => filme.titulo);

console.log(titulos);

// e) Use find() para encontrar o filme de id 4.

const filme = filmes.find((filme) => filme.id === 4);

console.log(filme);

// f) Crie uma solução que faça:

const resultado = filmes.filter(filme => filme.genero === "Ação").sort((a, b) => a.ano - b.ano).map(filme => filme.titulo);

console.log(resultado); 
