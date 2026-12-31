const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
    { id: 1, name: "Rahul", age: 21 },
    { id: 2, name: "Aman", age: 22 }
];

// GET - Display all students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST - Add a new student
app.post("/students", (req, res) => {
    const student = req.body;
    students.push(student);
    res.send("Student added successfully");
});

// PUT - Update student details
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (student) {
        student.name = req.body.name;
        student.age = req.body.age;
        res.send("Student updated successfully");
    } else {
        res.status(404).send("Student not found");
    }
});

// DELETE - Remove a student
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(s => s.id !== id);
    res.send("Student deleted successfully");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});