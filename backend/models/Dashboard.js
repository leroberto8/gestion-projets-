/** models/Dashboard.js — Disposition personnalisée du tableau de bord par utilisateur */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Dashboard = sequelize.define('Dashboard', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  layout: DataTypes.JSON,
}, { tableName: 'dashboards', updatedAt: false });

module.exports = Dashboard;
