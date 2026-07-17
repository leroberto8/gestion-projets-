/**
 * controllers/dashboard.controller.js
 * ---------------------------------------------------------------
 * Fournit les statistiques agrégées affichées sur le tableau de
 * bord personnalisé de chaque utilisateur.
 * ---------------------------------------------------------------
 */
const { Project, Task, Notification, User, Dashboard } = require('../models');
const { Op } = require('sequelize');
const { success, error } = require('../utils/response.util');

// GET /api/dashboard — statistiques globales pour l'utilisateur connecté
exports.getStats = async (req, res, next) => {
  try {
    const companyId = req.user.company_id;

    const totalProjects = await Project.count({ where: { company_id: companyId } });
    const activeProjects = await Project.count({ where: { company_id: companyId, statut: 'en_cours' } });

    const myTasks = await Task.findAll({
      include: [{ model: User, as: 'assignes', where: { id: req.user.id }, attributes: [] }],
    });

    const tachesEnRetard = myTasks.filter(
      (t) => t.date_fin && new Date(t.date_fin) < new Date() && t.statut !== 'termine'
    ).length;

    const notificationsNonLues = await Notification.count({ where: { user_id: req.user.id, lu: false } });

    return success(res, {
      total_projets: totalProjects,
      projets_actifs: activeProjects,
      mes_taches: myTasks.length,
      mes_taches_terminees: myTasks.filter((t) => t.statut === 'termine').length,
      mes_taches_en_retard: tachesEnRetard,
      notifications_non_lues: notificationsNonLues,
    });
  } catch (err) { next(err); }
};

// GET /api/dashboard/layout — récupère la disposition personnalisée des widgets
exports.getLayout = async (req, res, next) => {
  try {
    const dashboard = await Dashboard.findOne({ where: { user_id: req.user.id } });
    return success(res, dashboard ? dashboard.layout : null);
  } catch (err) { next(err); }
};

// PUT /api/dashboard/layout — sauvegarde la disposition des widgets (drag & drop)
exports.saveLayout = async (req, res, next) => {
  try {
    const { layout } = req.body;
    const [dashboard] = await Dashboard.findOrCreate({
      where: { user_id: req.user.id },
      defaults: { layout },
    });
    dashboard.layout = layout;
    await dashboard.save();
    return success(res, dashboard, 'Disposition sauvegardée.');
  } catch (err) { next(err); }
};
