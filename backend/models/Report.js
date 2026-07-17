/** models/Report.js — Rapports générés (journalier, hebdo, mensuel, budgétaire...) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Report = sequelize.define('Report', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  project_id: { type: DataTypes.INTEGER, allowNull: false },
  titre: { type: DataTypes.STRING(200), allowNull: false },
  type: {
    type: DataTypes.ENUM('journalier', 'hebdomadaire', 'mensuel', 'utilisateur', 'projet', 'budgetaire'),
    defaultValue: 'projet',
  },
  contenu: DataTypes.JSON,
  genere_par: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'reports', updatedAt: false });

module.exports = Report;
