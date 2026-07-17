/** models/TeamMember.js — Table pivot Utilisateur <-> Equipe (N-N) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TeamMember = sequelize.define('TeamMember', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  team_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  date_ajout: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { tableName: 'team_members', timestamps: false });

module.exports = TeamMember;
