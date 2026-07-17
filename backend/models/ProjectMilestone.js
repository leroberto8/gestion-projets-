/** models/ProjectMilestone.js — Jalons clés d'un projet */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ProjectMilestone = sequelize.define('ProjectMilestone', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  project_id: { type: DataTypes.INTEGER, allowNull: false },
  titre: { type: DataTypes.STRING(200), allowNull: false },
  date_prevue: DataTypes.DATEONLY,
  statut: { type: DataTypes.ENUM('en_attente', 'atteint', 'manque'), defaultValue: 'en_attente' },
}, { tableName: 'project_milestones', timestamps: false });

module.exports = ProjectMilestone;
