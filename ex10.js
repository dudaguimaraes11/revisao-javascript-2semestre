const filmes = [
    { titulo: 'Orgulho e Preconceito', genero: 'Romance'},
    { titulo: 'Mulherzinhas', genero: 'Drama' },
    { titulo: 'Querido Menino', genero: 'Drama' },
    { titulo: 'Vingadores', genero: 'Ação' },
];

const filmesAcao = filmes.filter((filme) => filme.genero === "Ação");

console.log(filmesAcao);
