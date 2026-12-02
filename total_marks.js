const findSum = function (sum, marks) {
    return sum + marks;
};

const marks = [12, 34, 67];

const result = marks.reduce(findSum, 0);
console.log(result);
