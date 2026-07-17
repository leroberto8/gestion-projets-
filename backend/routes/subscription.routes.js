/** routes/subscription.routes.js — /api/subscriptions */
const router = require('express').Router();
const ctrl = require('../controllers/subscription.controller');
const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.get('/', ctrl.getAll); // liste publique (page tarifs)
router.post('/', authenticate, authorize('super_admin'), ctrl.create);
router.put('/:id', authenticate, authorize('super_admin'), ctrl.update);
router.delete('/:id', authenticate, authorize('super_admin'), ctrl.remove);

module.exports = router;
