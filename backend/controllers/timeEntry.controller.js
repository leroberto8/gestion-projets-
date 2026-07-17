/**
 * controllers/timeEntry.controller.js — Déclaration du temps passé sur une tâche
 */
const { TimeEntry, Task } = require('../models');
const { success, error } = require('../utils/response.util');
const { Sequelize } = require('sequelize');

exports.getByTask = async (req, res, next) => {
  try {
    const entries = await TimeEntry.findAll({ where: { task_id: req.params.taskId } });
    return success(res, entries);
  } catch (err) { next(err); }
};

// POST /api/tasks/:taskId/time — déclarer des heures et cumuler temps_reel sur la tâche
exports.create = async (req, res, next) => {
  try {
    const { heures, date, note } = req.body;
    const task = await Task.findByPk(req.params.taskId);
    if (!task) return error(res, 'Tâche introuvable.', 404);

    const entry = await TimeEntry.create({
      task_id: task.id, user_id: req.user.id, heures, date, note,
    });

    task.temps_reel = Number(task.temps_reel) + Number(heures);
    await task.save();

    return success(res, entry, 'Temps enregistré.', 201);
  } catch (err) { next(err); }
};

// GET /api/reports/time-by-user?project_id=1 — utile pour les rapports
exports.summaryByUser = async (req, res, next) => {
  try {
    const rows = await TimeEntry.findAll({
      attributes: ['user_id', [Sequelize.fn('SUM', Sequelize.col('heures')), 'total_heures']],
      include: [{ model: Task, where: { project_id: req.query.project_id }, attributes: [] }],
      group: ['user_id'],
    });
    return success(res, rows);
  } catch (err) { next(err); }
};
