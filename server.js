const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple in-memory storage
let students = [];

// GET all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// POST new student
app.post('/api/students', (req, res) => {
  const { name, age, course, year } = req.body;

  // Validation
  if (!name || !course || !year) {
    return res.status(400).json({ error: 'Name, course, and year are required' });
  }
  if (!age || age <= 0) {
    return res.status(400).json({ error: 'Age must be greater than 0' });
  }

  // Create new student
  const newStudent = {
    id: Date.now(),
    name,
    age: Number(age),
    course,
    year,
    status: 'active'
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Student Management API is running!' }); // Fixed: removed extra parenthesis
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`); // Fixed: using backticks ` not quotes '
});