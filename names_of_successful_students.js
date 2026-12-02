const students = [
    { name: "Amit", marks: 75 },
    { name: "Priya", marks: 32 },
    { name: "Rahul", marks: 89 },
    { name: "Neha", marks: 45 },
];

const result = students
    .filter((student) => student.marks >= 40)
    .map((student) => student.name);

console.log(result);
