/**
 * validators/auth.validator.js — Règles de validation express-validator
 * pour les routes d'authentification (register / login).
 */
const { body } = require('express-validator');

const registerRules = [
  body('nom').trim().notEmpty().withMessage('Le nom est requis.'),
  body('prenom').trim().notEmpty().withMessage('Le prénom est requis.'),
  body('email').isEmail().withMessage('Email invalide.'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Le mot de passe doit contenir au moins 8 caractères.'),
  body('company_nom').optional().trim(),
];

const loginRules = [
  body('email').isEmail().withMessage('Email invalide.'),
  body('password').notEmpty().withMessage('Le mot de passe est requis.'),
];

module.exports = { registerRules, loginRules };
