/** models/Conversation.js — Conversations de messagerie (privée ou groupe) */
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Conversation = sequelize.define('Conversation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: DataTypes.STRING(150),
  type: { type: DataTypes.ENUM('privee', 'groupe'), defaultValue: 'privee' },
}, { tableName: 'conversations', updatedAt: false });

module.exports = Conversation;
