/** models/Team.js — Équipes internes d'une entreprise */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Team = sequelize.define('Team', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(150), allowNull: false },
  description: DataTypes.TEXT,
  company_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'teams' });

module.exports = Team;
