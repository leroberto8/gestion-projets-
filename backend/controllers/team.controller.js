/**
 * controllers/team.controller.js — Gestion des équipes internes
 */
const { Team, User, TeamMember } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getAll = async (req, res, next) => {
  try {
    const teams = await Team.findAll({
      where: { company_id: req.user.company_id },
      include: [{ model: User, as: 'membres', attributes: ['id', 'nom', 'prenom', 'email', 'photo'] }],
    });
    return success(res, teams);
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const team = await Team.findByPk(req.params.id, {
      include: [{ model: User, as: 'membres', attributes: ['id', 'nom', 'prenom', 'email', 'photo'] }],
    });
    if (!team) return error(res, 'Équipe introuvable.', 404);
    return success(res, team);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { nom, description } = req.body;
    const team = await Team.create({ nom, description, company_id: req.user.company_id });
    return success(res, team, 'Équipe créée.', 201);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const team = await Team.findByPk(req.params.id);
    if (!team) return error(res, 'Équipe introuvable.', 404);
    const { nom, description } = req.body;
    Object.assign(team, { nom: nom ?? team.nom, description: description ?? team.description });
    await team.save();
    return success(res, team, 'Équipe mise à jour.');
  } catch (err) { next(err); }
};

exports.addMember = async (req, res, next) => {
  try {
    const { user_id } = req.body;
    await TeamMember.findOrCreate({ where: { team_id: req.params.id, user_id } });
    return success(res, null, 'Membre ajouté à l\'équipe.');
  } catch (err) { next(err); }
};

exports.removeMember = async (req, res, next) => {
  try {
    await TeamMember.destroy({ where: { team_id: req.params.id, user_id: req.params.userId } });
    return success(res, null, 'Membre retiré de l\'équipe.');
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const team = await Team.findByPk(req.params.id);
    if (!team) return error(res, 'Équipe introuvable.', 404);
    await team.destroy();
    return success(res, null, 'Équipe supprimée.');
  } catch (err) { next(err); }
};
