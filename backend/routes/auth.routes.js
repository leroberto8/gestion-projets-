/** routes/auth.routes.js — /api/auth */
const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const authenticate = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');
const { registerRules, loginRules } = require('../validators/auth.validator');
const handleValidation = require('../validators/handleValidation');

router.post('/register', registerRules, handleValidation, ctrl.register);
router.post('/login', loginRules, handleValidation, ctrl.login);
router.get('/me', authenticate, ctrl.me);
router.put('/profile', authenticate, upload.single('photo'), ctrl.updateProfile);
router.put('/change-password', authenticate, ctrl.changePassword);

module.exports = router;
