const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Asset = require('./asset');
const Employee = require('./employee');

const AssetHistory = sequelize.define('AssetHistory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  asset_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Asset, key: 'id' },
    onDelete: 'CASCADE',
  },
  event_type: {
    type: DataTypes.ENUM('purchased', 'issued', 'returned', 'scrapped'),
    allowNull: false,
  },
  employee_id: {
    type: DataTypes.INTEGER,
    references: { model: Employee, key: 'id' },
    onDelete: 'SET NULL',
  },
  event_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = AssetHistory;