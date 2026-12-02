const students = [
    { name: "Amit", marks: [75, 80, 90] },
    { name: "Priya", marks: [30, 35, 40] },
    { name: "Rahul", marks: [85, 90, 95] },
    { name: "Neha", marks: [45, 50, 55] },
];
const sum = (num1, num2) => num1 + num2;

const result = students
    .map((student) => ({
        marks: student.marks.reduce((sum, marks) => sum + marks, 0),
        name: student.name,
    }))
    .map((student) => ({ marks: student.marks / 3, name: student.name }))
    .filter((student) => student.marks >= 50)
    .map((student) => student.name);

console.log(result);
