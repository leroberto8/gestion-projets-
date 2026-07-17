/** models/Calendar.js — Évènements de calendrier liés à un projet */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Calendar = sequelize.define('Calendar', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  project_id: { type: DataTypes.INTEGER, allowNull: false },
  titre: { type: DataTypes.STRING(200), allowNull: false },
  date_debut: { type: DataTypes.DATE, allowNull: false },
  date_fin: { type: DataTypes.DATE, allowNull: false },
  couleur: { type: DataTypes.STRING(20), defaultValue: '#4f46e5' },
}, { tableName: 'calendars', timestamps: false });

module.exports = Calendar;
