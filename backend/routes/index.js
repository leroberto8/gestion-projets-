/**
 * routes/index.js — Point d'entrée qui regroupe toutes les routes de l'API
 * sous le préfixe /api (voir server.js).
 */
const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/companies', require('./company.routes'));
router.use('/users', require('./user.routes'));
router.use('/teams', require('./team.routes'));
router.use('/projects', require('./project.routes'));
router.use('/tasks', require('./task.routes'));
router.use('/comments', require('./comment.routes'));
router.use('/attachments', require('./attachment.routes'));
router.use('/notifications', require('./notification.routes'));
router.use('/chat', require('./chat.routes'));
router.use('/reports', require('./report.routes'));
router.use('/subscriptions', require('./subscription.routes'));
router.use('/payments', require('./payment.routes'));
router.use('/dashboard', require('./dashboard.routes'));
router.use('/settings', require('./settings.routes'));
router.use('/activity', require('./activity.routes'));

module.exports = router;
