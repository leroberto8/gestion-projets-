/** models/Setting.js — Paramètres système (globaux ou par entreprise) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Setting = sequelize.define('Setting', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  company_id: { type: DataTypes.INTEGER, allowNull: true },
  cle: { type: DataTypes.STRING(100), allowNull: false },
  valeur: DataTypes.TEXT,
}, { tableName: 'settings', timestamps: false });

module.exports = Setting;
