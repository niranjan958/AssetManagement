const express = require('express');
const router = express.Router();
const { Asset, Employee } = require('../models');

// GET /dashboard
router.get('/', async (req, res) => {
  try {
    const totalAssets = await Asset.count();
    const availableAssets = await Asset.count({ where: { status: 'available' } });
    const totalEmployees = await Employee.count({ where: { status: 'active' } });
    res.render('dashboard/index', { 
      title: 'Dashboard', 
      totalAssets, 
      availableAssets, 
      totalEmployees,
      username: req.session.username 
    });
  } catch (err) {
    res.status(500).send('Dashboard error: ' + err.message);
  }
});

module.exports = router;