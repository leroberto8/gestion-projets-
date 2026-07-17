/**
 * models/Subscription.js — Plans d'abonnement (Free, Pro, Enterprise)
 */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Subscription = sequelize.define('Subscription', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(100), allowNull: false },
  prix: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
  duree_jours: { type: DataTypes.INTEGER, defaultValue: 30 },
  nombre_utilisateurs: { type: DataTypes.INTEGER, defaultValue: 5 },
  nombre_projets: { type: DataTypes.INTEGER, defaultValue: 3 },
  fonctionnalites: { type: DataTypes.JSON, allowNull: true },
}, { tableName: 'subscriptions' });

module.exports = Subscription;
