/**
 * validators/task.validator.js — Validation de la création/modification de tâches
 */
const { body } = require('express-validator');

const taskRules = [
  body('nom').trim().notEmpty().withMessage('Le nom de la tâche est requis.'),
  body('project_id').isInt().withMessage('project_id doit être un entier valide.'),
  body('priorite').optional().isIn(['basse', 'moyenne', 'haute', 'critique']),
  body('statut').optional().isIn(['a_faire', 'en_cours', 'en_revision', 'termine']),
];

module.exports = { taskRules };
