const students = [
    { name: "Ravi", marks: 72 },
    { name: "Sara", marks: 35 },
    { name: "John", marks: 90 }
];

const passed = students.filter(student => student.marks >= 40).map(s => s.name);
console.log(passed);

const tot = students.reduce((acc, n) => acc + n.marks, 0);
const avg = tot / students.length;
console.log(avg);

const stu = students.toSorted((x, y) => y.marks - x.marks);
console.log(stu);

const grds = {
  Ravi: "B+",
  Sara: "F",
  John: "A+"
};

const grades = students.map(student => ({
  ...student,
  grade: grds[student.name] || "N/A"
}));

console.log(grades);