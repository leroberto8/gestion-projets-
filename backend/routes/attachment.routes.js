/** routes/attachment.routes.js — /api/attachments */
const router = require('express').Router();
const ctrl = require('../controllers/attachment.controller');
const authenticate = require('../middleware/auth.middleware');

router.delete('/:id', authenticate, ctrl.remove);

module.exports = router;
