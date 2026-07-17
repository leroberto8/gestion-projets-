/**
 * controllers/notification.controller.js — Notifications de l'utilisateur connecté
 */
const { Notification } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getAll = async (req, res, next) => {
  try {
    const notifications = await Notification.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
      limit: 50,
    });
    return success(res, notifications);
  } catch (err) { next(err); }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const notif = await Notification.findByPk(req.params.id);
    if (!notif || notif.user_id !== req.user.id) return error(res, 'Notification introuvable.', 404);
    notif.lu = true;
    await notif.save();
    return success(res, notif, 'Notification marquée comme lue.');
  } catch (err) { next(err); }
};

exports.markAllAsRead = async (req, res, next) => {
  try {
    await Notification.update({ lu: true }, { where: { user_id: req.user.id, lu: false } });
    return success(res, null, 'Toutes les notifications ont été marquées comme lues.');
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Notification.destroy({ where: { id: req.params.id, user_id: req.user.id } });
    return success(res, null, 'Notification supprimée.');
  } catch (err) { next(err); }
};
