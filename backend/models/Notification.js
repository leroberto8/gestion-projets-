/** models/Notification.js — Notifications générées automatiquement pour un utilisateur */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Notification = sequelize.define('Notification', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  message: { type: DataTypes.STRING(500), allowNull: false },
  type: {
    type: DataTypes.ENUM('affectation', 'commentaire', 'echeance', 'message', 'paiement', 'systeme'),
    defaultValue: 'systeme',
  },
  lien: DataTypes.STRING(255),
  lu: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'notifications', updatedAt: false });

module.exports = Notification;
