/** routes/settings.routes.js — /api/settings */
const router = require('express').Router();
const ctrl = require('../controllers/settings.controller');
const authenticate = require('../middleware/auth.middleware');

router.get('/', authenticate, ctrl.getAll);
router.put('/', authenticate, ctrl.upsert);

module.exports = router;
