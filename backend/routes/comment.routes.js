/** routes/comment.routes.js — /api/comments (suppression directe par ID) */
const router = require('express').Router();
const ctrl = require('../controllers/comment.controller');
const authenticate = require('../middleware/auth.middleware');

router.delete('/:id', authenticate, ctrl.remove);

module.exports = router;
