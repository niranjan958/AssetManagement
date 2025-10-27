const express = require('express');
const router = express.Router();
const { Asset, Branch, AssetCategory, sequelize } = require('../models');

// GET /stock
router.get('/', async (req, res) => {
  try {
    const stockAssets = await Asset.findAll({
      where: { status: 'available' },
      include: [Branch, AssetCategory],
    });
    const branchTotals = await Asset.findAll({
      attributes: [
        [sequelize.fn('COUNT', sequelize.col('Asset.id')), 'total_assets'],
        [sequelize.fn('SUM', sequelize.col('Asset.value')), 'total_value'],
        [sequelize.col('Asset.branch_id'), 'branch_id'],
        [sequelize.col('Branch.name'), 'branch_name'],
      ],
      where: { status: 'available' },
      group: ['Asset.branch_id', 'Branch.name', 'Branch.id'],  // Qualify to avoid ambiguity
      include: [{
        model: Branch,
        attributes: ['name'],  // Only select needed Branch fields
      }],
    });
    const overallTotal = branchTotals.reduce((sum, bt) => sum + parseFloat(bt.dataValues.total_value || 0), 0);
    res.render('stock/index', { 
      title: 'Stock View', 
      stockAssets, 
      branchTotals, 
      overallTotal 
    });
  } catch (err) {
    console.error('Stock query error:', err);  // Log for debugging
    res.status(500).send('Error: ' + err.message);
  }
});

module.exports = router;