const express = require('express');
const router = express.Router();  // MISSING: This line defines the router
const { Asset, Employee, AssetHistory, AssetCategory } = require('../models');

// GET /issue
router.get('/', async (req, res) => {
  try {
    const availableAssets = await Asset.findAll({ 
      where: { status: 'available' },
      include: [AssetCategory],
    });
    const employees = await Employee.findAll({ where: { status: 'active' } });
    res.render('issue/index', { title: 'Issue Asset', availableAssets, employees });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// POST /issue
router.post('/', async (req, res) => {
  try {
    const { asset_id, employee_id } = req.body;
    await Asset.update({ 
      status: 'issued', 
      current_employee_id: employee_id,
      updated_at: new Date() 
    }, { where: { id: asset_id } });
    await AssetHistory.create({
      asset_id,
      event_type: 'issued',
      employee_id,
      event_date: new Date(),
    });
    res.redirect('/stock');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

module.exports = router;