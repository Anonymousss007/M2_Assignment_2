const students = [
    { name: "Aarav", marks: 88, email: "aarav@example.com" },
    { name: "Diya", marks: 95 },
    { name: "Rohan", marks: 91, email: "rohan@example.com" }
];
function printTopper(list) {
    if (list.length === 0) {
        console.log("No students available.");
        return;
    }
    let top = list[0];
    for (const stu of list) {
        if (stu.marks > top.marks) {
            top = stu;
        }
    }
    console.log(`Topper: ${top.name} with ${top.marks} marks`);
}
printTopper(students);
export {};
//# sourceMappingURL=Stu.js.map