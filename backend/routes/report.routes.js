/** routes/report.routes.js — /api/reports */
const router = require('express').Router();
const ctrl = require('../controllers/report.controller');
const timeCtrl = require('../controllers/timeEntry.controller');
const authenticate = require('../middleware/auth.middleware');

router.get('/project/:projectId', authenticate, ctrl.getByProject);
router.post('/generate', authenticate, ctrl.generate);
router.get('/time-by-user', authenticate, timeCtrl.summaryByUser);
router.delete('/:id', authenticate, ctrl.remove);

module.exports = router;
