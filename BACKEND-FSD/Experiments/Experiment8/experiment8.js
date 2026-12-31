const fs = require("fs");

let students = JSON.parse(fs.readFileSync("students.json", "utf8"));

// 1. Insert 5 student records
console.log("----- All Student Records -----");
console.log(students);

// 2. Find students older than 20
console.log("\n----- Students Older Than 20 -----");
let result = students.filter(student => student.age > 20);
console.log(result);

// 3. Update student's age using $set-style logic
console.log("\n----- Update Student Age -----");
let student = students.find(student => student.id === 1);

if (student) {
    const $set = { age: 24 };
    Object.assign(student, $set);
    console.log("Student updated successfully:", student);
}

// 4. Delete one student
console.log("\n----- Delete Student -----");
students = students.filter(student => student.id !== 2);
console.log("Student deleted successfully.");

// Save updated records
fs.writeFileSync("students.json", JSON.stringify(students, null, 2));

console.log("\n----- Final Student Records -----");
console.log(students);