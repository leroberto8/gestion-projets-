/** models/FileModel.js — Gestion documentaire générale (fichiers liés à un projet) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const FileModel = sequelize.define('FileModel', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  project_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  nom_fichier: { type: DataTypes.STRING(255), allowNull: false },
  url: { type: DataTypes.STRING(255), allowNull: false },
}, { tableName: 'files', updatedAt: false });

module.exports = FileModel;
