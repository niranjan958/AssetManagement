const express = require('express');
const router = express.Router();
const { Asset, AssetCategory, Branch } = require('../models');
const { Op } = require('../models');  // For queries

// GET /assets - View all with filters/search
router.get('/', async (req, res) => {
  try {
    const { category_id, search } = req.query;
    let where = {};
    if (category_id) where.category_id = parseInt(category_id);  // Ensure int
    if (search) where[Op.or] = [{ make: { [Op.iLike]: `%${search}%` } }, { model: { [Op.iLike]: `%${search}%` } }];
    const assets = await Asset.findAll({ where, include: [AssetCategory, Branch] });
    const categories = await AssetCategory.findAll();
    const branches = await Branch.findAll();
    res.render('assets/index', { 
      title: 'Asset Master', 
      assets, 
      categories, 
      branches,
      filters: { category_id, search }
    });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// GET /assets/add
router.get('/add', async (req, res) => {
  const categories = await AssetCategory.findAll();
  const branches = await Branch.findAll();
  res.render('assets/add', { title: 'Add Asset', categories, branches });
});

// POST /assets/add
router.post('/add', async (req, res) => {
  try {
    let { serial_number, make, model, category_id, purchase_date, value, branch_id, status } = req.body;
    // FIX: Convert empty ints to null for INTEGER fields
    category_id = category_id ? parseInt(category_id) : null;
    branch_id = branch_id ? parseInt(branch_id) : null;
    value = parseFloat(value) || 0.00;  // Ensure DECIMAL
    if (!category_id) {
      return res.status(400).send('Category is required.');
    }
    await Asset.create({ 
      serial_number, make, model, category_id, purchase_date, value, branch_id, status, 
      updated_at: new Date() 
    });
    res.redirect('/assets');
  } catch (err) {
    console.error('Add asset error:', err);  // Log for debugging
    res.status(500).send('Error adding asset: ' + err.message);
  }
});

// GET /assets/edit/:id
router.get('/edit/:id', async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id, { include: [AssetCategory, Branch] });
    const categories = await AssetCategory.findAll();
    const branches = await Branch.findAll();
    res.render('assets/edit', { title: 'Edit Asset', asset, categories, branches });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// POST /assets/edit/:id
router.post('/edit/:id', async (req, res) => {
  try {
    let { serial_number, make, model, category_id, purchase_date, value, branch_id, status } = req.body;
    // FIX: Convert empty ints to null for INTEGER fields
    category_id = category_id ? parseInt(category_id) : null;
    branch_id = branch_id ? parseInt(branch_id) : null;
    value = parseFloat(value) || 0.00;  // Ensure DECIMAL
    if (!category_id) {
      return res.status(400).send('Category is required.');
    }
    await Asset.update({ 
      serial_number, make, model, category_id, purchase_date, value, branch_id, status, 
      updated_at: new Date() 
    }, { where: { id: req.params.id } });
    res.redirect('/assets');
  } catch (err) {
    console.error('Edit asset error:', err);  // Log for debugging
    res.status(500).send('Error updating asset: ' + err.message);
  }
});

module.exports = router;