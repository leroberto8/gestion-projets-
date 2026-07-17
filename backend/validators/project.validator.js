/**
 * validators/project.validator.js — Validation de la création/modification de projets
 */
const { body } = require('express-validator');

const projectRules = [
  body('nom').trim().notEmpty().withMessage('Le nom du projet est requis.'),
  body('date_debut').optional().isISO8601().withMessage('Date de début invalide.'),
  body('date_fin').optional().isISO8601().withMessage('Date de fin invalide.'),
  body('budget').optional().isDecimal().withMessage('Le budget doit être un nombre.'),
  body('priorite').optional().isIn(['basse', 'moyenne', 'haute', 'critique']),
  body('statut').optional().isIn(['planifie', 'en_cours', 'en_pause', 'termine', 'archive']),
];

module.exports = { projectRules };
