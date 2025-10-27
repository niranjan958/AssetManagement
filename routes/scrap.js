const express = require('express');
const router = express.Router();
const { Asset, AssetHistory, AssetCategory, Op } = require('../models');  // Added AssetCategory & Op imports

// GET /scrap
router.get('/', async (req, res) => {
  try {
    const assets = await Asset.findAll({ 
      where: { status: { [Op.notIn]: ['scrapped'] } },
      include: [AssetCategory],  // Simplified: auto-aliases to AssetCategory
    });
    res.render('scrap/index', { title: 'Scrap Asset', assets });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// POST /scrap
router.post('/', async (req, res) => {
  try {
    const { asset_id, reason } = req.body;
    await Asset.update({ status: 'scrapped', updated_at: new Date() }, { where: { id: asset_id } });
    await AssetHistory.create({
      asset_id,
      event_type: 'scrapped',
      event_date: new Date(),
      reason,
    });
    res.redirect('/stock');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

module.exports = router; 