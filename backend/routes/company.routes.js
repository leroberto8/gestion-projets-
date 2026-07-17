/** routes/company.routes.js — /api/companies */
const router = require('express').Router();
const ctrl = require('../controllers/company.controller');
const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

router.get('/', authenticate, authorize('super_admin'), ctrl.getAll);
router.get('/:id', authenticate, ctrl.getOne);
router.put('/:id', authenticate, authorize('super_admin', 'admin_entreprise'), upload.single('logo'), ctrl.update);
router.put('/:id/suspend', authenticate, authorize('super_admin'), ctrl.suspend);
router.delete('/:id', authenticate, authorize('super_admin'), ctrl.remove);

module.exports = router;
