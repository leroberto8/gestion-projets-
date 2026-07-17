/** routes/user.routes.js — /api/users */
const router = require('express').Router();
const ctrl = require('../controllers/user.controller');
const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.get('/', authenticate, ctrl.getAll);
router.get('/:id', authenticate, ctrl.getOne);
router.post('/', authenticate, authorize('super_admin', 'admin_entreprise'), ctrl.create);
router.put('/:id', authenticate, authorize('super_admin', 'admin_entreprise'), ctrl.update);
router.delete('/:id', authenticate, authorize('super_admin', 'admin_entreprise'), ctrl.remove);

module.exports = router;
