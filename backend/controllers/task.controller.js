/**
 * controllers/task.controller.js
 * ---------------------------------------------------------------
 * CRUD des tâches + sous-tâches, changement de statut (Kanban),
 * affectation de membres, gestion de la priorité.
 * ---------------------------------------------------------------
 */
const { Task, User, TaskComment, TaskAttachment, Notification } = require('../models');
const { success, error } = require('../utils/response.util');

// GET /api/tasks?project_id=1 — liste des tâches (racines + sous-tâches imbriquées)
exports.getAll = async (req, res, next) => {
  try {
    const where = {};
    if (req.query.project_id) where.project_id = req.query.project_id;
    if (req.query.statut) where.statut = req.query.statut;

    const tasks = await Task.findAll({
      where: { ...where, parent_id: null }, // seulement les tâches racines
      include: [
        { model: User, as: 'assignes', attributes: ['id', 'nom', 'prenom', 'photo'], through: { attributes: [] } },
        { model: Task, as: 'sousTaches' },
      ],
      order: [['created_at', 'ASC']],
    });
    return success(res, tasks);
  } catch (err) { next(err); }
};

// GET /api/tasks/:id
exports.getOne = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [
        { model: User, as: 'assignes', attributes: ['id', 'nom', 'prenom', 'photo'], through: { attributes: [] } },
        { model: Task, as: 'sousTaches' },
        { model: TaskComment, as: 'commentaires', include: [{ model: User, as: 'auteur', attributes: ['id', 'nom', 'prenom', 'photo'] }] },
        { model: TaskAttachment, as: 'piecesJointes' },
      ],
    });
    if (!task) return error(res, 'Tâche introuvable.', 404);
    return success(res, task);
  } catch (err) { next(err); }
};

// POST /api/tasks — création d'une tâche (ou sous-tâche si parent_id fourni)
exports.create = async (req, res, next) => {
  try {
    const { nom, description, priorite, date_debut, date_fin, temps_estime, project_id, parent_id, assignes } = req.body;

    const task = await Task.create({
      nom, description, priorite, date_debut, date_fin, temps_estime,
      project_id, parent_id: parent_id || null,
      created_by: req.user.id,
    });

    if (Array.isArray(assignes) && assignes.length) {
      await task.addAssignes(assignes);
      await Promise.all(
        assignes.map((uid) =>
          Notification.create({
            user_id: uid,
            message: `Vous avez été affecté à la tâche "${task.nom}"`,
            type: 'affectation',
            lien: `/tasks/${task.id}`,
          })
        )
      );
    }

    return success(res, task, 'Tâche créée avec succès.', 201);
  } catch (err) { next(err); }
};

// PUT /api/tasks/:id
exports.update = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return error(res, 'Tâche introuvable.', 404);

    const fields = ['nom', 'description', 'priorite', 'date_debut', 'date_fin', 'temps_estime', 'temps_reel'];
    fields.forEach((f) => { if (req.body[f] !== undefined) task[f] = req.body[f]; });

    await task.save();
    return success(res, task, 'Tâche mise à jour.');
  } catch (err) { next(err); }
};

// PATCH /api/tasks/:id/status — utilisé par le glisser-déposer du Kanban
exports.updateStatus = async (req, res, next) => {
  try {
    const { statut } = req.body;
    const task = await Task.findByPk(req.params.id);
    if (!task) return error(res, 'Tâche introuvable.', 404);

    task.statut = statut;
    await task.save();
    return success(res, task, 'Statut de la tâche mis à jour.');
  } catch (err) { next(err); }
};

// POST /api/tasks/:id/assign — affecter un ou plusieurs membres
exports.assign = async (req, res, next) => {
  try {
    const { user_ids } = req.body;
    const task = await Task.findByPk(req.params.id);
    if (!task) return error(res, 'Tâche introuvable.', 404);

    await task.addAssignes(user_ids);
    await Promise.all(
      user_ids.map((uid) =>
        Notification.create({
          user_id: uid,
          message: `Vous avez été affecté à la tâche "${task.nom}"`,
          type: 'affectation',
          lien: `/tasks/${task.id}`,
        })
      )
    );

    return success(res, null, 'Membres affectés à la tâche.');
  } catch (err) { next(err); }
};

// DELETE /api/tasks/:id
exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return error(res, 'Tâche introuvable.', 404);
    await task.destroy();
    return success(res, null, 'Tâche supprimée.');
  } catch (err) { next(err); }
};
