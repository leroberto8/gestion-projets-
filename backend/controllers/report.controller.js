/**
 * controllers/report.controller.js
 * ---------------------------------------------------------------
 * Génération de rapports (projet, budgétaire, par utilisateur...).
 * Le contenu du rapport est calculé à la volée et stocké en JSON.
 * ---------------------------------------------------------------
 */
const { Report, Project, Task } = require('../models');
const { success, error } = require('../utils/response.util');

exports.getByProject = async (req, res, next) => {
  try {
    const reports = await Report.findAll({ where: { project_id: req.params.projectId }, order: [['created_at', 'DESC']] });
    return success(res, reports);
  } catch (err) { next(err); }
};

// POST /api/reports/generate — calcule les statistiques du projet et sauvegarde un rapport
exports.generate = async (req, res, next) => {
  try {
    const { project_id, type, titre } = req.body;

    const project = await Project.findByPk(project_id, { include: [Task] });
    if (!project) return error(res, 'Projet introuvable.', 404);

    const tasks = project.Tasks || [];
    const total = tasks.length;
    const terminees = tasks.filter((t) => t.statut === 'termine').length;
    const enCours = tasks.filter((t) => t.statut === 'en_cours').length;
    const enRetard = tasks.filter((t) => t.date_fin && new Date(t.date_fin) < new Date() && t.statut !== 'termine').length;
    const tempsEstimeTotal = tasks.reduce((sum, t) => sum + Number(t.temps_estime || 0), 0);
    const tempsReelTotal = tasks.reduce((sum, t) => sum + Number(t.temps_reel || 0), 0);

    const contenu = {
      total_taches: total,
      taches_terminees: terminees,
      taches_en_cours: enCours,
      taches_en_retard: enRetard,
      pourcentage_avancement: total ? Math.round((terminees / total) * 100) : 0,
      temps_estime_total: tempsEstimeTotal,
      temps_reel_total: tempsReelTotal,
      budget: project.budget,
    };

    const report = await Report.create({
      project_id,
      titre: titre || `Rapport ${type || 'projet'} - ${project.nom}`,
      type: type || 'projet',
      contenu,
      genere_par: req.user.id,
    });

    return success(res, report, 'Rapport généré avec succès.', 201);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Report.destroy({ where: { id: req.params.id } });
    return success(res, null, 'Rapport supprimé.');
  } catch (err) { next(err); }
};
