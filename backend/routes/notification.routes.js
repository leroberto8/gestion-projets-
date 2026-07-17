/** routes/notification.routes.js — /api/notifications */
const router = require('express').Router();
const ctrl = require('../controllers/notification.controller');
const authenticate = require('../middleware/auth.middleware');

router.get('/', authenticate, ctrl.getAll);
router.put('/:id/read', authenticate, ctrl.markAsRead);
router.put('/read-all', authenticate, ctrl.markAllAsRead);
router.delete('/:id', authenticate, ctrl.remove);

module.exports = router;
