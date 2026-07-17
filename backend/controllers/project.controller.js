/**
 * controllers/project.controller.js
 * ---------------------------------------------------------------
 * CRUD complet des projets + actions métier : archiver, cloner,
 * ajouter une équipe/des membres.
 * ---------------------------------------------------------------
 */
const { Project, Task, User, Team, Notification } = require('../models');
const { success, error } = require('../utils/response.util');

// GET /api/projects — liste des projets visibles par l'utilisateur courant
exports.getAll = async (req, res, next) => {
  try {
    const where = { company_id: req.user.company_id };
    if (req.query.statut) where.statut = req.query.statut;

    const projects = await Project.findAll({
      where,
      include: [
        { model: User, as: 'chefProjet', attributes: ['id', 'nom', 'prenom', 'photo'] },
        { model: User, as: 'membres', attributes: ['id', 'nom', 'prenom', 'photo'], through: { attributes: [] } },
        { model: Task },
      ],
      order: [['created_at', 'DESC']],
    });
    return success(res, projects);
  } catch (err) { next(err); }
};

// GET /api/projects/:id
exports.getOne = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        { model: User, as: 'chefProjet', attributes: ['id', 'nom', 'prenom', 'photo'] },
        { model: User, as: 'membres', attributes: ['id', 'nom', 'prenom', 'photo'], through: { attributes: [] } },
        { model: Task },
        { model: Team },
      ],
    });
    if (!project) return error(res, 'Projet introuvable.', 404);
    return success(res, project);
  } catch (err) { next(err); }
};

// POST /api/projects
exports.create = async (req, res, next) => {
  try {
    const { nom, description, date_debut, date_fin, budget, priorite, team_id, membres } = req.body;

    const project = await Project.create({
      nom, description, date_debut, date_fin, budget,
      priorite: priorite || 'moyenne',
      chef_projet_id: req.user.id,
      team_id: team_id || null,
      company_id: req.user.company_id,
    });

    if (Array.isArray(membres) && membres.length) {
      await project.addMembres(membres); // méthode générée par belongsToMany "as: membres"
    }

    return success(res, project, 'Projet créé avec succès.', 201);
  } catch (err) { next(err); }
};

// PUT /api/projects/:id
exports.update = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return error(res, 'Projet introuvable.', 404);

    const fields = ['nom', 'description', 'date_debut', 'date_fin', 'budget', 'priorite', 'statut', 'team_id'];
    fields.forEach((f) => { if (req.body[f] !== undefined) project[f] = req.body[f]; });

    await project.save();
    return success(res, project, 'Projet mis à jour.');
  } catch (err) { next(err); }
};

// PUT /api/projects/:id/archive
exports.archive = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return error(res, 'Projet introuvable.', 404);
    project.statut = 'archive';
    await project.save();
    return success(res, project, 'Projet archivé.');
  } catch (err) { next(err); }
};

// POST /api/projects/:id/clone — Duplique un projet et ses tâches (sans les membres affectés)
exports.clone = async (req, res, next) => {
  try {
    const original = await Project.findByPk(req.params.id, { include: [Task] });
    if (!original) return error(res, 'Projet introuvable.', 404);

    const clone = await Project.create({
      nom: `${original.nom} (copie)`,
      description: original.description,
      date_debut: original.date_debut,
      date_fin: original.date_fin,
      budget: original.budget,
      priorite: original.priorite,
      statut: 'planifie',
      chef_projet_id: req.user.id,
      team_id: original.team_id,
      company_id: req.user.company_id,
    });

    for (const task of original.Tasks || []) {
      await Task.create({
        nom: task.nom,
        description: task.description,
        priorite: task.priorite,
        statut: 'a_faire',
        date_debut: task.date_debut,
        date_fin: task.date_fin,
        temps_estime: task.temps_estime,
        project_id: clone.id,
        created_by: req.user.id,
      });
    }

    return success(res, clone, 'Projet cloné avec succès.', 201);
  } catch (err) { next(err); }
};

// POST /api/projects/:id/members — ajouter un ou plusieurs membres au projet
exports.addMembers = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return error(res, 'Projet introuvable.', 404);

    const { user_ids } = req.body; // tableau d'IDs
    await project.addMembres(user_ids);

    // Notifier chaque membre ajouté
    await Promise.all(
      user_ids.map((uid) =>
        Notification.create({
          user_id: uid,
          message: `Vous avez été ajouté au projet "${project.nom}"`,
          type: 'affectation',
          lien: `/projects/${project.id}`,
        })
      )
    );

    return success(res, null, 'Membres ajoutés au projet.');
  } catch (err) { next(err); }
};

// DELETE /api/projects/:id
exports.remove = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return error(res, 'Projet introuvable.', 404);
    await project.destroy();
    return success(res, null, 'Projet supprimé.');
  } catch (err) { next(err); }
};
