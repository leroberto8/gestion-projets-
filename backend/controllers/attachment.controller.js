/**
 * controllers/attachment.controller.js — Pièces jointes des tâches (upload local via Multer)
 */
const { TaskAttachment } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getByTask = async (req, res, next) => {
  try {
    const attachments = await TaskAttachment.findAll({ where: { task_id: req.params.taskId } });
    return success(res, attachments);
  } catch (err) { next(err); }
};

// POST /api/tasks/:taskId/attachments — le fichier est déjà stocké par upload.middleware.js
exports.upload = async (req, res, next) => {
  try {
    if (!req.file) return error(res, 'Aucun fichier fourni.', 400);

    const attachment = await TaskAttachment.create({
      task_id: req.params.taskId,
      user_id: req.user.id,
      nom_fichier: req.file.originalname,
      url: `/uploads/${req.file.filename}`,
      taille: req.file.size,
      type: req.file.mimetype,
    });

    return success(res, attachment, 'Fichier téléversé avec succès.', 201);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const attachment = await TaskAttachment.findByPk(req.params.id);
    if (!attachment) return error(res, 'Pièce jointe introuvable.', 404);
    await attachment.destroy();
    return success(res, null, 'Pièce jointe supprimée.');
  } catch (err) { next(err); }
};
