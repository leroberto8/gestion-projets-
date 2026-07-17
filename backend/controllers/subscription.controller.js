/**
 * controllers/subscription.controller.js — Gestion des plans d'abonnement (Super Admin)
 */
const { Subscription } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getAll = async (req, res, next) => {
  try {
    const plans = await Subscription.findAll();
    return success(res, plans);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const plan = await Subscription.create(req.body);
    return success(res, plan, 'Plan créé.', 201);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const plan = await Subscription.findByPk(req.params.id);
    if (!plan) return error(res, 'Plan introuvable.', 404);
    Object.assign(plan, req.body);
    await plan.save();
    return success(res, plan, 'Plan mis à jour.');
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Subscription.destroy({ where: { id: req.params.id } });
    return success(res, null, 'Plan supprimé.');
  } catch (err) { next(err); }
};
