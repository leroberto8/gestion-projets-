/** models/Integration.js — Intégrations tierces (Slack, Google Drive, MS Teams) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Integration = sequelize.define('Integration', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  company_id: { type: DataTypes.INTEGER, allowNull: false },
  nom: { type: DataTypes.STRING(100), allowNull: false },
  config: DataTypes.JSON,
  actif: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'integrations', timestamps: false });

module.exports = Integration;
