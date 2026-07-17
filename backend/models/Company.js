/**
 * models/Company.js — Entreprises clientes de la plateforme
 */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Company = sequelize.define('Company', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(150), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true, validate: { isEmail: true } },
  telephone: DataTypes.STRING(30),
  adresse: DataTypes.STRING(255),
  secteur: DataTypes.STRING(100),
  logo: DataTypes.STRING(255),
  subscription_id: { type: DataTypes.INTEGER, allowNull: true },
  statut: { type: DataTypes.ENUM('actif', 'suspendu', 'essai'), defaultValue: 'essai' },
  date_creation: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { tableName: 'companies' });

module.exports = Company;
