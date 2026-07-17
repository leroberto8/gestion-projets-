/** models/Message.js — Messages échangés en temps réel (Socket.IO) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Message = sequelize.define('Message', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  conversation_id: { type: DataTypes.INTEGER, allowNull: false },
  expediteur_id: { type: DataTypes.INTEGER, allowNull: false },
  contenu: { type: DataTypes.TEXT, allowNull: false },
  lu: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'messages', updatedAt: false });

module.exports = Message;
