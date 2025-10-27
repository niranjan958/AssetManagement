const express = require('express');
const router = express.Router();
const { AssetHistory, Asset, Employee, AssetCategory } = require('../models');

// GET /history - List assets
router.get('/', async (req, res) => {
  try {
    const assets = await Asset.findAll({ include: [AssetCategory] });
    res.render('history/index', { title: 'Asset History', assets, history: null, asset: null });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

// GET /history/:id
router.get('/:id', async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id, { include: [AssetCategory] });
    const history = await AssetHistory.findAll({
      where: { asset_id: req.params.id },
      include: [Employee],
      order: [['event_date', 'ASC']],
    });
    res.render('history/index', { title: 'Asset History', assets: null, history, asset });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

module.exports = router;