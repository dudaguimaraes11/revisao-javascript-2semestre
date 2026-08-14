const filmes = [
    { titulo: 'Orgulho e Preconceito', ano: 2005 },
    { titulo: 'Mulherzinhas', ano: 2019},
    { titulo: 'Querido Menino', ano: 2019 },
    { titulo: 'Vingadores', ano: 2018 },
];

filmes.sort((a, b) => a.ano - b.ano);

console.log(filmes);
