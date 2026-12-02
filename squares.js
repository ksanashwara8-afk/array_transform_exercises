const getSquares = function (number) {
    return number * number;
};

const numbers = [1, 2, 3, 4, 5];
const result = numbers.map(getSquares);
console.log(result);
