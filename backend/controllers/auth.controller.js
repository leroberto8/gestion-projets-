/**
 * controllers/auth.controller.js
 * ---------------------------------------------------------------
 * Inscription, connexion, profil courant, déconnexion (côté client),
 * réinitialisation de mot de passe.
 * ---------------------------------------------------------------
 */
const bcrypt = require('bcryptjs');
const { User, Company, Subscription } = require('../models');
const { generateToken } = require('../utils/jwt.util');
const { success, error } = require('../utils/response.util');

// POST /api/auth/register — Crée une entreprise + son premier administrateur
exports.register = async (req, res, next) => {
  try {
    const { nom, prenom, email, password, telephone, company_nom } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) return error(res, 'Cet email est déjà utilisé.', 409);

    // Abonnement gratuit par défaut pour toute nouvelle entreprise
    const freePlan = await Subscription.findOne({ where: { nom: 'Free' } });

    const company = await Company.create({
      nom: company_nom || `${prenom} ${nom} - Entreprise`,
      email,
      subscription_id: freePlan ? freePlan.id : null,
      statut: 'essai',
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      nom,
      prenom,
      email,
      telephone,
      password: hashedPassword,
      role: 'admin_entreprise', // le créateur du compte devient admin de son entreprise
      company_id: company.id,
    });

    const token = generateToken(user);
    return success(res, { user, token }, 'Compte créé avec succès.', 201);
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.scope('withPassword').findOne({ where: { email } });
    if (!user) return error(res, 'Identifiants incorrects.', 401);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return error(res, 'Identifiants incorrects.', 401);

    if (user.statut !== 'actif') return error(res, 'Ce compte est désactivé.', 403);

    user.last_login = new Date();
    await user.save();

    const token = generateToken(user);
    const userSafe = user.toJSON();
    delete userSafe.password;

    return success(res, { user: userSafe, token }, 'Connexion réussie.');
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me — Retourne le profil de l'utilisateur connecté
exports.me = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Company, include: [Subscription] }],
    });
    return success(res, user, 'Profil récupéré.');
  } catch (err) {
    next(err);
  }
};

// PUT /api/auth/profile — Met à jour le profil (nom, téléphone, photo)
exports.updateProfile = async (req, res, next) => {
  try {
    const { nom, prenom, telephone } = req.body;
    const user = await User.findByPk(req.user.id);

    if (nom) user.nom = nom;
    if (prenom) user.prenom = prenom;
    if (telephone) user.telephone = telephone;
    if (req.file) user.photo = `/uploads/${req.file.filename}`;

    await user.save();
    return success(res, user, 'Profil mis à jour.');
  } catch (err) {
    next(err);
  }
};

// PUT /api/auth/change-password
exports.changePassword = async (req, res, next) => {
  try {
    const { ancien_mot_de_passe, nouveau_mot_de_passe } = req.body;
    const user = await User.scope('withPassword').findByPk(req.user.id);

    const isMatch = await bcrypt.compare(ancien_mot_de_passe, user.password);
    if (!isMatch) return error(res, 'Ancien mot de passe incorrect.', 400);

    user.password = await bcrypt.hash(nouveau_mot_de_passe, 10);
    await user.save();

    return success(res, null, 'Mot de passe modifié avec succès.');
  } catch (err) {
    next(err);
  }
};
