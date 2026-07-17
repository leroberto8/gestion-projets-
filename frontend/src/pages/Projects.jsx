/**
 * pages/Projects.jsx
 * ---------------------------------------------------------------
 * Liste de tous les projets de l'entreprise + modal de création.
 * ---------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projectService } from '../services/project.service';

const emptyForm = { nom: '', description: '', date_debut: '', date_fin: '', budget: '', priorite: 'moyenne' };

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState('');

  function loadProjects() {
    setLoading(true);
    projectService.getAll().then((res) => setProjects(res.data)).finally(() => setLoading(false));
  }

  useEffect(loadProjects, []);

  async function handleCreate(e) {
    e.preventDefault();
    await projectService.create(form);
    setShowModal(false);
    setForm(emptyForm);
    loadProjects();
  }

  const filtered = filter ? projects.filter((p) => p.statut === filter) : projects;

  return (
    <MainLayout>
      <div className="page-header">
        <h2>Projets</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Nouveau projet</button>
      </div>

      <div className="flex gap-sm" style={{ marginBottom: 'var(--space-lg)', flexWrap: 'wrap' }}>
        {['', 'planifie', 'en_cours', 'en_pause', 'termine', 'archive'].map((s) => (
          <button
            key={s || 'tous'}
            className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(s)}
          >
            {s || 'Tous'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex-center" style={{ padding: 'var(--space-xxl)' }}><div className="spinner" /></div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
          {filtered.length === 0 && <div className="empty-state">Aucun projet ne correspond à ce filtre.</div>}
        </div>
      )}

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Nouveau projet</h3>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label className="form-label">Nom du projet</label>
                <input className="form-input" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-2" style={{ gap: 'var(--space-md)' }}>
                <div className="form-group">
                  <label className="form-label">Date de début</label>
                  <input className="form-input" type="date" value={form.date_debut} onChange={(e) => setForm({ ...form, date_debut: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date de fin</label>
                  <input className="form-input" type="date" value={form.date_fin} onChange={(e) => setForm({ ...form, date_fin: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-2" style={{ gap: 'var(--space-md)' }}>
                <div className="form-group">
                  <label className="form-label">Budget (€)</label>
                  <input className="form-input" type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Priorité</label>
                  <select className="form-select" value={form.priorite} onChange={(e) => setForm({ ...form, priorite: e.target.value })}>
                    <option value="basse">Basse</option>
                    <option value="moyenne">Moyenne</option>
                    <option value="haute">Haute</option>
                    <option value="critique">Critique</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-sm" style={{ marginTop: 'var(--space-lg)' }}>
                <button type="button" className="btn btn-secondary btn-block" onClick={() => setShowModal(false)}>Annuler</button>
                <button type="submit" className="btn btn-primary btn-block">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
