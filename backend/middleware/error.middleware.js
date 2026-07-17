/**
 * middleware/error.middleware.js — Gestionnaire d'erreurs global Express
 * Doit être déclaré en tout dernier dans server.js (après toutes les routes).
 */
function errorHandler(err, req, res, next) {
  console.error('🔥 Erreur serveur :', err.stack || err.message);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Erreur interne du serveur.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}

module.exports = errorHandler;
