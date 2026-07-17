/**
 * middleware/role.middleware.js
 * ---------------------------------------------------------------
 * Restreint l'accès d'une route à une liste de rôles autorisés.
 * Usage : router.post('/', authenticate, authorize('admin_entreprise','chef_projet'), ctrl)
 * ---------------------------------------------------------------
 */
const { error } = require('../utils/response.util');

function authorize(...rolesAutorises) {
  return (req, res, next) => {
    if (!req.user) return error(res, 'Non authentifié.', 401);
    if (!rolesAutorises.includes(req.user.role)) {
      return error(res, "Vous n'avez pas les droits nécessaires pour cette action.", 403);
    }
    next();
  };
}

module.exports = authorize;
