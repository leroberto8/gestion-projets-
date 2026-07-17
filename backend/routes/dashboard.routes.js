/** routes/dashboard.routes.js — /api/dashboard */
const router = require('express').Router();
const ctrl = require('../controllers/dashboard.controller');
const authenticate = require('../middleware/auth.middleware');

router.get('/', authenticate, ctrl.getStats);
router.get('/layout', authenticate, ctrl.getLayout);
router.put('/layout', authenticate, ctrl.saveLayout);

module.exports = router;
