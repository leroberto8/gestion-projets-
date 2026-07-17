/** models/TaskChecklist.js — Sous-listes de contrôle à l'intérieur d'une tâche */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TaskChecklist = sequelize.define('TaskChecklist', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  task_id: { type: DataTypes.INTEGER, allowNull: false },
  libelle: { type: DataTypes.STRING(255), allowNull: false },
  fait: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'task_checklists', timestamps: false });

module.exports = TaskChecklist;
