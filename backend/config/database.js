/**
 * config/database.js
 * ---------------------------------------------------------------
 * Initialise la connexion Sequelize vers MySQL (Laragon en local).
 * Toutes les variables sont lues depuis le fichier .env
 * ---------------------------------------------------------------
 */
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'gestion_projets',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    define: {
      underscored: true,      // snake_case pour les colonnes générées automatiquement
      timestamps: true,       // created_at / updated_at automatiques
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// Fonction utilitaire pour tester la connexion au démarrage du serveur
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Connexion MySQL établie avec succès.');
  } catch (error) {
    console.error('❌ Impossible de se connecter à la base de données :', error.message);
    process.exit(1);
  }
}

module.exports = { sequelize, testConnection };
