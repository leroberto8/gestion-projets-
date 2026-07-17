/** models/TaskAttachment.js — Pièces jointes uploadées sur une tâche */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TaskAttachment = sequelize.define('TaskAttachment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  task_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  nom_fichier: { type: DataTypes.STRING(255), allowNull: false },
  url: { type: DataTypes.STRING(255), allowNull: false },
  taille: DataTypes.INTEGER,
  type: DataTypes.STRING(100),
}, { tableName: 'task_attachments', updatedAt: false });

module.exports = TaskAttachment;
