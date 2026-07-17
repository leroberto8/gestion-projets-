/**
 * controllers/settings.controller.js — Paramètres système / entreprise
 */
const { Setting } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getAll = async (req, res, next) => {
  try {
    const settings = await Setting.findAll({ where: { company_id: req.user.company_id } });
    return success(res, settings);
  } catch (err) { next(err); }
};

exports.upsert = async (req, res, next) => {
  try {
    const { cle, valeur } = req.body;
    const [setting] = await Setting.findOrCreate({
      where: { company_id: req.user.company_id, cle },
      defaults: { valeur },
    });
    setting.valeur = valeur;
    await setting.save();
    return success(res, setting, 'Paramètre enregistré.');
  } catch (err) { next(err); }
};
