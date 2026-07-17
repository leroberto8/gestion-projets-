/** routes/chat.routes.js — /api/chat */
const router = require('express').Router();
const ctrl = require('../controllers/chat.controller');
const authenticate = require('../middleware/auth.middleware');

router.get('/conversations', authenticate, ctrl.getConversations);
router.post('/conversations', authenticate, ctrl.createConversation);
router.get('/conversations/:id/messages', authenticate, ctrl.getMessages);
router.post('/conversations/:id/messages', authenticate, ctrl.sendMessage);

module.exports = router;
