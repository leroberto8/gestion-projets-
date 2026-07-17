/** models/TimeEntry.js — Temps de travail déclaré par un utilisateur sur une tâche */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TimeEntry = sequelize.define('TimeEntry', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  task_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  heures: { type: DataTypes.DECIMAL(5, 2), allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  note: DataTypes.STRING(255),
}, { tableName: 'time_entries', updatedAt: false });

module.exports = TimeEntry;
