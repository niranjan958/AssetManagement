const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const AssetCategory = require('./assetCategory');
const Branch = require('./branch');
const Employee = require('./employee');

const Asset = sequelize.define('Asset', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  serial_number: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
  },
  make: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  model: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: AssetCategory, key: 'id' },
    onDelete: 'RESTRICT',
  },
  purchase_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  value: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
  },
  branch_id: {
    type: DataTypes.INTEGER,
    references: { model: Branch, key: 'id' },
    onDelete: 'SET NULL',
  },
  current_employee_id: {
    type: DataTypes.INTEGER,
    references: { model: Employee, key: 'id' },
    onDelete: 'SET NULL',
  },
  status: {
    type: DataTypes.ENUM('available', 'issued', 'scrapped'),
    defaultValue: 'available',
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = Asset;