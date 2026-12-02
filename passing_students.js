const hasPassed = function (student) {
    return student.marks >= 40;
};

const students = [
    { name: "Amit", marks: 75 },
    { name: "Priya", marks: 32 },
    { name: "Rahul", marks: 89 },
    { name: "Neha", marks: 45 },
];
const result = students.filter(hasPassed);
console.log(result);
