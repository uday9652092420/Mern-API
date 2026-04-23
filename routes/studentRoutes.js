const express = require('express');
const router = express.Router();
const Student = require('../models/Student');


// Create a new student
router.post('/createstudent', async (req, res) => {
    try {
        const student = new Student(req.body);
        const saved = await student.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
// Get all students
router.get('/getallstudents', (req, res) => {
    Student.find()
        .then(students => res.json(students))
        .catch(err => res.status(500).json({ error: err.message }));
});

// Get a student by ID
router.get('/getstudent/:id', (req, res) => {
    Student.findById(req.params.id)
        .then(student => {
            if (!student) {
                return res.status(404).json({ error: 'Student not found' });
            }
            res.json(student);
        })
        .catch(err => res.status(500).json({ error: err.message }));
});

// Update a student by ID
router.put('/updatestudent/:id', (req, res) => {
    const { name, age, email } = req.body;
    Student.findByIdAndUpdate(req.params.id, { name, age, email }, { new: true })
        .then(student => {
            if (!student) {
                return res.status(404).json({ error: 'Student not found' });
            }
            res.json(student);
        })
        .catch(err => res.status(500).json({ error: err.message }));
});
// Update a student by ID partially
router.patch('/updatestudentpartial/:id', (req, res) => {
    Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then(student => {
            if (!student) {
                return res.status(404).json({ error: 'Student not found' });
            }
            res.json(student);
        })
        .catch(err => res.status(500).json({ error: err.message }));
});

// Delete a student by ID
router.delete('/deletestudent/:id', (req, res) => {
    Student.findByIdAndDelete(req.params.id)
        .then(student => {
            if (!student) {
                return res.status(404).json({ error: 'Student not found' });
            }
            res.json({ message: 'Student deleted successfully' });
        })
        .catch(err => res.status(500).json({ error: err.message }));
});

module.exports = router;