/** models/Task.js — Tâches et sous-tâches (auto-référence via parent_id) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Task = sequelize.define('Task', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(200), allowNull: false },
  description: DataTypes.TEXT,
  priorite: { type: DataTypes.ENUM('basse', 'moyenne', 'haute', 'critique'), defaultValue: 'moyenne' },
  statut: {
    type: DataTypes.ENUM('a_faire', 'en_cours', 'en_revision', 'termine'),
    defaultValue: 'a_faire',
  },
  date_debut: DataTypes.DATEONLY,
  date_fin: DataTypes.DATEONLY,
  temps_estime: { type: DataTypes.DECIMAL(6, 2), defaultValue: 0 },
  temps_reel: { type: DataTypes.DECIMAL(6, 2), defaultValue: 0 },
  parent_id: { type: DataTypes.INTEGER, allowNull: true },
  project_id: { type: DataTypes.INTEGER, allowNull: false },
  created_by: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'tasks' });

module.exports = Task;
