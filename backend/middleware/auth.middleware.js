/**
 * middleware/auth.middleware.js
 * ---------------------------------------------------------------
 * Vérifie la présence et la validité du token JWT dans l'en-tête
 * "Authorization: Bearer <token>". Attache l'utilisateur décodé à
 * req.user pour que les contrôleurs suivants puissent l'utiliser.
 * ---------------------------------------------------------------
 */
const { verifyToken } = require('../utils/jwt.util');
const { error } = require('../utils/response.util');
const { User } = require('../models');

async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return error(res, 'Authentification requise. Token manquant.', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await User.findByPk(decoded.id);
    if (!user || user.statut !== 'actif') {
      return error(res, 'Compte introuvable ou désactivé.', 401);
    }

    req.user = user; // utilisateur courant disponible dans toute la suite de la requête
    next();
  } catch (err) {
    return error(res, 'Token invalide ou expiré.', 401);
  }
}

module.exports = authenticate;
