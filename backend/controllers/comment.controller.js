/**
 * controllers/comment.controller.js — Commentaires sur les tâches
 */
const { TaskComment, User, Task, Notification } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getByTask = async (req, res, next) => {
  try {
    const comments = await TaskComment.findAll({
      where: { task_id: req.params.taskId },
      include: [{ model: User, as: 'auteur', attributes: ['id', 'nom', 'prenom', 'photo'] }],
      order: [['created_at', 'ASC']],
    });
    return success(res, comments);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { contenu } = req.body;
    const task = await Task.findByPk(req.params.taskId, { include: ['assignes'] });
    if (!task) return error(res, 'Tâche introuvable.', 404);

    const comment = await TaskComment.create({
      task_id: task.id,
      user_id: req.user.id,
      contenu,
    });

    // Notifier les personnes assignées (sauf l'auteur du commentaire)
    const destinataires = (task.assignes || []).filter((u) => u.id !== req.user.id);
    await Promise.all(
      destinataires.map((u) =>
        Notification.create({
          user_id: u.id,
          message: `Nouveau commentaire sur la tâche "${task.nom}"`,
          type: 'commentaire',
          lien: `/tasks/${task.id}`,
        })
      )
    );

    return success(res, comment, 'Commentaire ajouté.', 201);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const comment = await TaskComment.findByPk(req.params.id);
    if (!comment) return error(res, 'Commentaire introuvable.', 404);
    if (comment.user_id !== req.user.id && req.user.role === 'membre') {
      return error(res, 'Action non autorisée.', 403);
    }
    await comment.destroy();
    return success(res, null, 'Commentaire supprimé.');
  } catch (err) { next(err); }
};
