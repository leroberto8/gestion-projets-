/** routes/task.routes.js — /api/tasks */
const router = require('express').Router();
const ctrl = require('../controllers/task.controller');
const commentCtrl = require('../controllers/comment.controller');
const attachmentCtrl = require('../controllers/attachment.controller');
const timeCtrl = require('../controllers/timeEntry.controller');
const authenticate = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');
const { taskRules } = require('../validators/task.validator');
const handleValidation = require('../validators/handleValidation');

router.get('/', authenticate, ctrl.getAll);
router.get('/:id', authenticate, ctrl.getOne);
router.post('/', authenticate, taskRules, handleValidation, ctrl.create);
router.put('/:id', authenticate, ctrl.update);
router.patch('/:id/status', authenticate, ctrl.updateStatus);
router.post('/:id/assign', authenticate, ctrl.assign);
router.delete('/:id', authenticate, ctrl.remove);

// Sous-ressources d'une tâche
router.get('/:taskId/comments', authenticate, commentCtrl.getByTask);
router.post('/:taskId/comments', authenticate, commentCtrl.create);
router.get('/:taskId/attachments', authenticate, attachmentCtrl.getByTask);
router.post('/:taskId/attachments', authenticate, upload.single('file'), attachmentCtrl.upload);
router.get('/:taskId/time', authenticate, timeCtrl.getByTask);
router.post('/:taskId/time', authenticate, timeCtrl.create);

module.exports = router;
