/** models/AuditLog.js — Journal d'audit détaillé (avant/après) pour la conformité */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const AuditLog = sequelize.define('AuditLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  table_name: { type: DataTypes.STRING(100), allowNull: false },
  record_id: { type: DataTypes.INTEGER, allowNull: false },
  operation: { type: DataTypes.ENUM('INSERT', 'UPDATE', 'DELETE'), allowNull: false },
  ancien: DataTypes.JSON,
  nouveau: DataTypes.JSON,
}, { tableName: 'audit_logs', updatedAt: false });

module.exports = AuditLog;
