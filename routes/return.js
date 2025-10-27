const express = require('express');
const router = express.Router();
const { Asset, Employee, AssetHistory, AssetCategory } = require('../models');

// GET /return
router.get('/', async (req, res) => {
  try {
    const issuedAssets = await Asset.findAll({ 
      where: { status: 'issued' },
      include: [AssetCategory, { model: Employee, as: 'CurrentEmployee' }],  // Use alias
    });
    res.render('return/index', { title: 'Return Asset', issuedAssets });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// POST /return
router.post('/', async (req, res) => {
  try {
    const { asset_id, reason } = req.body;
    const asset = await Asset.findByPk(asset_id, { include: [{ model: Employee, as: 'CurrentEmployee' }] });
    const employee_id = asset.CurrentEmployee ? asset.CurrentEmployee.id : null;
    if (!employee_id) {
      return res.status(400).send('No employee assigned to this asset.');
    }
    await Asset.update({ 
      status: 'available', 
      current_employee_id: null,  // NEW: Clear holder
      updated_at: new Date() 
    }, { where: { id: asset_id } });
    await AssetHistory.create({
      asset_id,
      event_type: 'returned',
      employee_id,
      event_date: new Date(),
      reason,
    });
    res.redirect('/stock');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

module.exports = router;