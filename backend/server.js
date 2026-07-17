/**
 * server.js
 * ---------------------------------------------------------------
 * Point d'entrée principal du backend Node.js / Express.
 * - Connecte la base de données MySQL via Sequelize
 * - Configure les middlewares globaux (CORS, JSON, fichiers statiques)
 * - Monte toutes les routes API sous /api
 * - Initialise Socket.IO pour la messagerie et les notifications temps réel
 * ---------------------------------------------------------------
 */
require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const path = require('path');
const { Server } = require('socket.io');

const { sequelize, testConnection } = require('./config/database');
require('./models'); // charge tous les modèles + associations
const routes = require('./routes');
const errorHandler = require('./middleware/error.middleware');

const app = express();
const server = http.createServer(app);

// ---------------------------------------------------------------
// Socket.IO — messagerie instantanée & notifications en temps réel
// ---------------------------------------------------------------
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true },
});

io.on('connection', (socket) => {
  console.log(`🔌 Client connecté : ${socket.id}`);

  // Le client rejoint une "room" par conversation pour recevoir les messages ciblés
  socket.on('rejoindre_conversation', (conversationId) => {
    socket.join(`conversation_${conversationId}`);
  });

  // Le client rejoint sa room personnelle pour recevoir ses notifications
  socket.on('rejoindre_utilisateur', (userId) => {
    socket.join(`user_${userId}`);
  });

  socket.on('disconnect', () => {
    console.log(`❌ Client déconnecté : ${socket.id}`);
  });
});

app.set('io', io); // rend l'instance Socket.IO disponible dans les contrôleurs (req.app.get('io'))

// ---------------------------------------------------------------
// Middlewares globaux
// ---------------------------------------------------------------
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---------------------------------------------------------------
// Routes API
// ---------------------------------------------------------------
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'API Gestion de Projets opérationnelle' }));
app.use('/api', routes);

// Route 404 pour toute requête API inconnue
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Route API introuvable.' }));

// Gestionnaire d'erreurs global (toujours en dernier)
app.use(errorHandler);

// ---------------------------------------------------------------
// Démarrage du serveur
// ---------------------------------------------------------------
const PORT = process.env.PORT || 5000;

async function start() {
  await testConnection();

  // sync({ alter: true }) met à jour les tables existantes selon les modèles.
  // En production, préférez des migrations dédiées plutôt que 'alter'.
  await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
  console.log('✅ Modèles synchronisés avec la base de données.');

  server.listen(PORT, () => {
    console.log(`🚀 Serveur backend démarré sur http://localhost:${PORT}`);
  });
}

start();

module.exports = { app, server, io };
