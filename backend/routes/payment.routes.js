/** routes/payment.routes.js — /api/payments */
const router = require('express').Router();
const ctrl = require('../controllers/payment.controller');
const authenticate = require('../middleware/auth.middleware');

router.get('/company/:companyId', authenticate, ctrl.getByCompany);
router.post('/checkout', authenticate, ctrl.checkout);

module.exports = router;
