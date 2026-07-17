/**
 * controllers/activity.controller.js — Journal d'activité (audit léger)
 */
const { ActivityLog, User } = require('../models');
const { success } = require('../utils/response.util');

exports.getAll = async (req, res, next) => {
  try {
    const logs = await ActivityLog.findAll({
      include: [{ model: User, attributes: ['id', 'nom', 'prenom'] }],
      order: [['created_at', 'DESC']],
      limit: 100,
    });
    return success(res, logs);
  } catch (err) { next(err); }
};
