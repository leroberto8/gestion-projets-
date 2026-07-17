/** models/TaskAssignment.js — Affectation d'une tâche à un ou plusieurs utilisateurs */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TaskAssignment = sequelize.define('TaskAssignment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  task_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  assigned_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { tableName: 'task_assignments', timestamps: false });

module.exports = TaskAssignment;
