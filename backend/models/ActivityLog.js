/** models/ActivityLog.js — Historique des actions effectuées dans l'application */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ActivityLog = sequelize.define('ActivityLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  action: { type: DataTypes.STRING(255), allowNull: false },
  cible: DataTypes.STRING(255),
}, { tableName: 'activity_logs', updatedAt: false });

module.exports = ActivityLog;
