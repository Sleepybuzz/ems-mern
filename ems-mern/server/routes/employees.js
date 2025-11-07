const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Employee = require('../models/Employee');

// Create
router.post('/',
  body('name').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('role').notEmpty().withMessage('Role is required'),
  body('salary').isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
      const emp = new Employee(req.body);
      await emp.save();
      res.status(201).json(emp);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
});

// Read all
router.get('/', async (req, res) => {
  try {
    const list = await Employee.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update
router.put('/:id',
  body('name').optional().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
      const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!emp) return res.status(404).json({ message: 'Employee not found' });
      res.json(emp);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
