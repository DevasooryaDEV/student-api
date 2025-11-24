const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '../data/students.json');

// Helper function to read students data
const readStudentsData = async () => {
  try {
    const data = await fs.readFile(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    return [];
  }
};

// Helper function to write students data
const writeStudentsData = async (students) => {
  await fs.writeFile(dataPath, JSON.stringify(students, null, 2));
};

// GET all students
router.get('/', async (req, res) => {
  try {
    const students = await readStudentsData();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// POST new student
router.post('/', async (req, res) => {
  try {
    const { name, age, course, year, status } = req.body;

    // Validation
    if (!name || !course || !year) {
      return res.status(400).json({ 
        error: 'Name, course, and year are required fields' 
      });
    }

    if (!age || isNaN(age) || age <= 0) {
      return res.status(400).json({ 
        error: 'Age must be a number greater than 0' 
      });
    }

    // Read existing students
    const students = await readStudentsData();

    // Create new student
    const newStudent = {
      id: Date.now().toString(), // Generate unique ID
      name: name.trim(),
      age: parseInt(age),
      course: course.trim(),
      year: year.trim(),
      status: status || 'active'
    };

    // Add to students array
    students.push(newStudent);

    // Save to file
    await writeStudentsData(students);

    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add student' });
  }
});

module.exports = router;