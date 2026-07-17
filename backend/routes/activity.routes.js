/** routes/activity.routes.js — /api/activity */
const router = require('express').Router();
const ctrl = require('../controllers/activity.controller');
const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.get('/', authenticate, authorize('super_admin', 'admin_entreprise'), ctrl.getAll);

module.exports = router;
