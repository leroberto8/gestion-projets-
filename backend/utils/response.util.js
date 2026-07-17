/**
 * utils/response.util.js — Format de réponse API standardisé
 * Toutes les réponses suivent la structure : { success, message, data }
 */
function success(res, data = null, message = 'OK', statusCode = 200) {
  return res.status(statusCode).json({ success: true, message, data });
}

function error(res, message = 'Une erreur est survenue', statusCode = 400, errors = null) {
  return res.status(statusCode).json({ success: false, message, errors });
}

module.exports = { success, error };
