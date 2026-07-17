/** models/Project.js — Projets créés par les entreprises */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Project = sequelize.define('Project', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(200), allowNull: false },
  description: DataTypes.TEXT,
  date_debut: DataTypes.DATEONLY,
  date_fin: DataTypes.DATEONLY,
  budget: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  priorite: { type: DataTypes.ENUM('basse', 'moyenne', 'haute', 'critique'), defaultValue: 'moyenne' },
  statut: {
    type: DataTypes.ENUM('planifie', 'en_cours', 'en_pause', 'termine', 'archive'),
    defaultValue: 'planifie',
  },
  chef_projet_id: { type: DataTypes.INTEGER, allowNull: false },
  team_id: { type: DataTypes.INTEGER, allowNull: true },
  company_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'projects' });

module.exports = Project;
