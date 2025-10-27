const express = require('express');
const router = express.Router();
const { AssetCategory } = require('../models');

// GET /categories
router.get('/', async (req, res) => {
  try {
    const categories = await AssetCategory.findAll();
    res.render('categories/index', { title: 'Asset Category Master', categories });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// GET /categories/add
router.get('/add', (req, res) => {
  res.render('categories/add', { title: 'Add Category' });
});

// POST /categories/add
router.post('/add', async (req, res) => {
  try {
    await AssetCategory.create(req.body);
    res.redirect('/categories');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// GET /categories/edit/:id
router.get('/edit/:id', async (req, res) => {
  try {
    const category = await AssetCategory.findByPk(req.params.id);
    res.render('categories/edit', { title: 'Edit Category', category });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// POST /categories/edit/:id
router.post('/edit/:id', async (req, res) => {
  try {
    await AssetCategory.update(req.body, { where: { id: req.params.id } });
    res.redirect('/categories');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

module.exports = router;