const express = require('express');
const router = express.Router();
const { Employee, Branch } = require('../models');
const { Op } = require('../models');  // For queries

// GET /employees - View all with filters/search
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    console.log("dfsdfsd");
    
    let where = {};
    if (status) where.status = status;
    if (search) where[Op.or] = [{ name: { [Op.iLike]: `%${search}%` } }, { email: { [Op.iLike]: `%${search}%` } }];
    const employees = await Employee.findAll({ where, include: [Branch] });
    const branches = await Branch.findAll();
      console.log("dfsdfsd", employees);
    res.render('employees/index', { 
      title: 'Employee Master', 
      employees, 
      branches,
      filters: { status, search }
    });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// GET /employees/add
router.get('/add', async (req, res) => {
  const branches = await Branch.findAll();
  res.render('employees/add', { title: 'Add Employee', branches });
});

// POST /employees/add
router.post('/add', async (req, res) => {
  try {
    let { name, email, phone, branch_id, status } = req.body;
    // FIX: Convert empty branch_id to null for INTEGER field
    branch_id = branch_id ? parseInt(branch_id) : null;
    await Employee.create({ name, email, phone, branch_id, status, updated_at: new Date() });
    res.redirect('/employees');
  } catch (err) {
    console.error('Add employee error:', err);  // Log for debugging
    res.status(500).send('Error adding employee: ' + err.message);
  }
});

// GET /employees/edit/:id
router.get('/edit/:id', async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id, { include: [Branch] });
    const branches = await Branch.findAll();
    res.render('employees/edit', { title: 'Edit Employee', employee, branches });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// POST /employees/edit/:id
router.post('/edit/:id', async (req, res) => {
  try {
    let { name, email, phone, branch_id, status } = req.body;
    // FIX: Convert empty branch_id to null for INTEGER field
    branch_id = branch_id ? parseInt(branch_id) : null;
    await Employee.update({ name, email, phone, branch_id, status, updated_at: new Date() }, { where: { id: req.params.id } });
    res.redirect('/employees');
  } catch (err) {
    console.error('Edit employee error:', err);  // Log for debugging
    res.status(500).send('Error updating employee: ' + err.message);
  }
});

module.exports = router;