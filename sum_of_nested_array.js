const numbers = [
    [1, 2, 3],
    [4, 5],
    [6, 7, 8, 9],
];

const result = numbers.map((numbers) =>
    numbers.reduce((sum, marks) => sum + marks, 0),
);

console.log(result);
