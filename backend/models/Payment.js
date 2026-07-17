/**
 * models/Payment.js — Historique des paiements / renouvellements d'abonnement
 */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  company_id: { type: DataTypes.INTEGER, allowNull: false },
  subscription_id: { type: DataTypes.INTEGER, allowNull: false },
  montant: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  mode: { type: DataTypes.ENUM('carte', 'mobile_money', 'virement', 'autre'), defaultValue: 'carte' },
  transaction_ref: DataTypes.STRING(150),
  statut: { type: DataTypes.ENUM('en_attente', 'valide', 'echoue', 'rembourse'), defaultValue: 'en_attente' },
}, { tableName: 'payments', updatedAt: false });

module.exports = Payment;
