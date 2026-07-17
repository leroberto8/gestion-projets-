/**
 * controllers/user.controller.js
 * ---------------------------------------------------------------
 * Gestion des utilisateurs au sein d'une entreprise (CRUD, rôles,
 * activation/désactivation).
 * ---------------------------------------------------------------
 */
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { success, error } = require('../utils/response.util');

// GET /api/users — Liste des utilisateurs de l'entreprise courante
exports.getAll = async (req, res, next) => {
  try {
    const where = req.user.role === 'super_admin' ? {} : { company_id: req.user.company_id };
    const users = await User.findAll({ where, order: [['created_at', 'DESC']] });
    return success(res, users);
  } catch (err) { next(err); }
};

// GET /api/users/:id
exports.getOne = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return error(res, 'Utilisateur introuvable.', 404);
    return success(res, user);
  } catch (err) { next(err); }
};

// POST /api/users — Un admin_entreprise invite un nouveau collaborateur
exports.create = async (req, res, next) => {
  try {
    const { nom, prenom, email, password, role, telephone } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) return error(res, 'Cet email est déjà utilisé.', 409);

    const hashedPassword = await bcrypt.hash(password || 'Passer123!', 10);

    const user = await User.create({
      nom, prenom, email, telephone,
      password: hashedPassword,
      role: role || 'membre',
      company_id: req.user.company_id,
    });

    return success(res, user, 'Utilisateur créé avec succès.', 201);
  } catch (err) { next(err); }
};

// PUT /api/users/:id
exports.update = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return error(res, 'Utilisateur introuvable.', 404);

    const { nom, prenom, telephone, role, statut } = req.body;
    Object.assign(user, {
      nom: nom ?? user.nom,
      prenom: prenom ?? user.prenom,
      telephone: telephone ?? user.telephone,
      role: role ?? user.role,
      statut: statut ?? user.statut,
    });

    await user.save();
    return success(res, user, 'Utilisateur mis à jour.');
  } catch (err) { next(err); }
};

// DELETE /api/users/:id
exports.remove = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return error(res, 'Utilisateur introuvable.', 404);
    await user.destroy();
    return success(res, null, 'Utilisateur supprimé.');
  } catch (err) { next(err); }
};
