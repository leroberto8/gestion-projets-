/**
 * controllers/company.controller.js
 * ---------------------------------------------------------------
 * Gestion des entreprises. Réservé principalement au Super Admin,
 * sauf la consultation de sa propre entreprise (Admin Entreprise).
 * ---------------------------------------------------------------
 */
const { Company, Subscription, User } = require('../models');
const { success, error } = require('../utils/response.util');

// GET /api/companies — Liste toutes les entreprises (Super Admin)
exports.getAll = async (req, res, next) => {
  try {
    const companies = await Company.findAll({ include: [Subscription] });
    return success(res, companies, 'Liste des entreprises récupérée.');
  } catch (err) { next(err); }
};

// GET /api/companies/:id
exports.getOne = async (req, res, next) => {
  try {
    const company = await Company.findByPk(req.params.id, {
      include: [Subscription, { model: User }],
    });
    if (!company) return error(res, 'Entreprise introuvable.', 404);
    return success(res, company);
  } catch (err) { next(err); }
};

// PUT /api/companies/:id — Mettre à jour les informations d'une entreprise
exports.update = async (req, res, next) => {
  try {
    const company = await Company.findByPk(req.params.id);
    if (!company) return error(res, 'Entreprise introuvable.', 404);

    const { nom, telephone, adresse, secteur } = req.body;
    Object.assign(company, {
      nom: nom ?? company.nom,
      telephone: telephone ?? company.telephone,
      adresse: adresse ?? company.adresse,
      secteur: secteur ?? company.secteur,
    });
    if (req.file) company.logo = `/uploads/${req.file.filename}`;

    await company.save();
    return success(res, company, 'Entreprise mise à jour.');
  } catch (err) { next(err); }
};

// PUT /api/companies/:id/suspend — Suspendre une entreprise (Super Admin)
exports.suspend = async (req, res, next) => {
  try {
    const company = await Company.findByPk(req.params.id);
    if (!company) return error(res, 'Entreprise introuvable.', 404);
    company.statut = 'suspendu';
    await company.save();
    return success(res, company, 'Entreprise suspendue.');
  } catch (err) { next(err); }
};

// DELETE /api/companies/:id
exports.remove = async (req, res, next) => {
  try {
    const company = await Company.findByPk(req.params.id);
    if (!company) return error(res, 'Entreprise introuvable.', 404);
    await company.destroy();
    return success(res, null, 'Entreprise supprimée.');
  } catch (err) { next(err); }
};
