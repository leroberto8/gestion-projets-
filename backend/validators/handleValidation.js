/**
 * validators/handleValidation.js — Middleware générique qui vérifie le
 * résultat des règles express-validator et renvoie une erreur 422 propre.
 */
const { validationResult } = require('express-validator');
const { error } = require('../utils/response.util');

function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return error(res, 'Erreur de validation des données.', 422, errors.array());
  }
  next();
}

module.exports = handleValidation;
