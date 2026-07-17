/**
 * controllers/payment.controller.js
 * ---------------------------------------------------------------
 * Simule le traitement d'un paiement d'abonnement (à connecter à un
 * vrai prestataire tel que Stripe / CinetPay / Orange Money selon
 * le marché ciblé) et active l'abonnement de l'entreprise.
 * ---------------------------------------------------------------
 */
const { Payment, Company, Subscription } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getByCompany = async (req, res, next) => {
  try {
    const payments = await Payment.findAll({ where: { company_id: req.params.companyId }, include: [Subscription] });
    return success(res, payments);
  } catch (err) { next(err); }
};

// POST /api/payments/checkout — enregistre un paiement puis met à jour l'abonnement
exports.checkout = async (req, res, next) => {
  try {
    const { subscription_id, mode, transaction_ref } = req.body;
    const company = await Company.findByPk(req.user.company_id);
    const plan = await Subscription.findByPk(subscription_id);
    if (!company || !plan) return error(res, 'Entreprise ou plan introuvable.', 404);

    const payment = await Payment.create({
      company_id: company.id,
      subscription_id: plan.id,
      montant: plan.prix,
      mode: mode || 'carte',
      transaction_ref,
      statut: 'valide', // en production : vérifier la réponse du prestataire de paiement avant de valider
    });

    company.subscription_id = plan.id;
    company.statut = 'actif';
    await company.save();

    return success(res, payment, 'Paiement validé, abonnement activé.', 201);
  } catch (err) { next(err); }
};
