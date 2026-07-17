/** routes/project.routes.js — /api/projects */
const router = require('express').Router();
const ctrl = require('../controllers/project.controller');
const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');
const { projectRules } = require('../validators/project.validator');
const handleValidation = require('../validators/handleValidation');

router.get('/', authenticate, ctrl.getAll);
router.get('/:id', authenticate, ctrl.getOne);
router.post('/', authenticate, authorize('admin_entreprise', 'chef_projet'), projectRules, handleValidation, ctrl.create);
router.put('/:id', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.update);
router.put('/:id/archive', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.archive);
router.post('/:id/clone', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.clone);
router.post('/:id/members', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.addMembers);
router.delete('/:id', authenticate, authorize('admin_entreprise', 'chef_projet'), ctrl.remove);

module.exports = router;
