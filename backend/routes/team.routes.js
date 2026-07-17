/** routes/team.routes.js — /api/teams */
const router = require('express').Router();
const ctrl = require('../controllers/team.controller');
const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

router.get('/', authenticate, ctrl.getAll);
router.get('/:id', authenticate, ctrl.getOne);
router.post('/', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.create);
router.put('/:id', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.update);
router.post('/:id/members', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.addMember);
router.delete('/:id/members/:userId', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.removeMember);
router.delete('/:id', authenticate, authorize('admin_entreprise'), ctrl.remove);

module.exports = router;
