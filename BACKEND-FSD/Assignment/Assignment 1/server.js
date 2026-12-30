const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

const filePath = path.join(__dirname, 'students.json');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/add-student', (req, res) => {
    const { name, email, rollno } = req.body;

    let students = [];

    if (fs.existsSync(filePath)) {
        students = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }

    const student = {
        id: Date.now(),
        name,
        email,
        rollno: Number(rollno)
    };

    students.push(student);

    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

    res.send(`
        <h2>Student Registered Successfully!</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Roll Number: ${rollno}</p>
        <a href="/">Register Another Student</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});