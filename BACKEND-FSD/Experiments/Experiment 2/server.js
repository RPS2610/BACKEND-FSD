const fs = require("fs");

// CREATE a file
fs.writeFileSync("student.txt", "Hello, this is my first file!");

// READ the file
const data = fs.readFileSync("student.txt", "utf8");
console.log("File Content:", data);

// UPDATE the file
fs.appendFileSync("student.txt", "\nWelcome to Node.js File System Module.");

const updatedData = fs.readFileSync("student.txt", "utf8");
console.log("Updated Content:", updatedData);

// DELETE the file
fs.unlinkSync("student.txt");
console.log("File deleted successfully.");