/**
 * models/User.js — Utilisateurs (tous rôles confondus : super_admin, admin_entreprise,
 * chef_projet, membre, client). Le mot de passe est toujours stocké haché (bcrypt).
 */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(100), allowNull: false },
  prenom: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true, validate: { isEmail: true } },
  telephone: DataTypes.STRING(30),
  password: { type: DataTypes.STRING(255), allowNull: false },
  photo: { type: DataTypes.STRING(255), allowNull: true },
  role: {
    type: DataTypes.ENUM('super_admin', 'admin_entreprise', 'chef_projet', 'membre', 'client'),
    defaultValue: 'membre',
  },
  statut: { type: DataTypes.ENUM('actif', 'inactif', 'invite'), defaultValue: 'actif' },
  company_id: { type: DataTypes.INTEGER, allowNull: true },
  last_login: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'users',
  defaultScope: {
    attributes: { exclude: ['password'] }, // ne jamais renvoyer le mot de passe par défaut
  },
  scopes: {
    withPassword: { attributes: {} },
  },
});

module.exports = User;
