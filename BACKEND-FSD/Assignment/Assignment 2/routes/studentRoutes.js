const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const filePath = path.join(__dirname, '../students.json');

const getStudents = () => {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

const saveStudents = (students) => {
    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));
};

router.post('/', (req, res) => {
    const { name, email, rollno } = req.body;

    if (!name || !email || !rollno) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const students = getStudents();

    const student = {
        id: Date.now().toString(),
        name,
        email,
        rollno: Number(rollno)
    };

    students.push(student);
    saveStudents(students);

    res.status(201).json({
        message: 'Student added successfully',
        student
    });
});

router.get('/', (req, res) => {
    const students = getStudents();
    res.json(students);
});

router.get('/:id', (req, res) => {
    const students = getStudents();

    const student = students.find(s => s.id === req.params.id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
});

router.put('/:id', (req, res) => {
    const students = getStudents();

    const index = students.findIndex(s => s.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const { name, email, rollno } = req.body;

    students[index] = {
        ...students[index],
        name: name ?? students[index].name,
        email: email ?? students[index].email,
        rollno: rollno !== undefined ? Number(rollno) : students[index].rollno
    };

    saveStudents(students);

    res.json({
        message: 'Student updated successfully',
        student: students[index]
    });
});

router.delete('/:id', (req, res) => {
    const students = getStudents();

    const filteredStudents = students.filter(s => s.id !== req.params.id);

    if (filteredStudents.length === students.length) {
        return res.status(404).json({ message: 'Student not found' });
    }

    saveStudents(filteredStudents);

    res.json({ message: 'Student deleted successfully' });
});

module.exports = router;