const sequelize = require('../config/database');
const User = require('./user');
const Employee = require('./employee');
const Asset = require('./asset');
const AssetCategory = require('./assetCategory');
const Branch = require('./branch');
const AssetHistory = require('./assetHistory');
const { Op } = require('sequelize');  

// Defer associations
setTimeout(() => {
  Employee.belongsTo(Branch, { foreignKey: 'branch_id' });
  Asset.belongsTo(AssetCategory, { foreignKey: 'category_id' });
  Asset.belongsTo(Branch, { foreignKey: 'branch_id' });
  Asset.belongsTo(Employee, { foreignKey: 'current_employee_id', as: 'CurrentEmployee' });
  AssetHistory.belongsTo(Asset, { foreignKey: 'asset_id' });
  AssetHistory.belongsTo(Employee, { foreignKey: 'employee_id' });
  Asset.hasMany(AssetHistory, { foreignKey: 'asset_id' });
}, 0);

// Sync with logging
sequelize.sync({ alter: true, logging: (msg) => console.log('SQL:', msg) }).then(() => {
  console.log('Database synced successfully');
}).catch((err) => {
  console.error('Sync failed:', err);
});

module.exports = {
  sequelize,
  User,
  Employee,
  Asset,
  AssetCategory,
  Branch,
  AssetHistory,
  Op,
};