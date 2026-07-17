/**
 * pages/ProjectDetails.jsx
 * ---------------------------------------------------------------
 * Vue détaillée d'un projet : informations générales, membres,
 * tableau Kanban des tâches, et panneau de détail/commentaires
 * d'une tâche sélectionnée.
 * ---------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../components/MainLayout.jsx';
import KanbanBoard from '../components/KanbanBoard.jsx';
import { projectService } from '../services/project.service';
import { taskService } from '../services/task.service';

const emptyTask = { nom: '', description: '', priorite: 'moyenne', date_fin: '' };

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskForm, setTaskForm] = useState(emptyTask);

  function loadProject() {
    projectService.getOne(id).then((res) => setProject(res.data));
  }
  function loadTasks() {
    taskService.getAll({ project_id: id }).then((res) => setTasks(res.data));
  }

  useEffect(() => { loadProject(); loadTasks(); }, [id]);

  async function openTask(task) {
    const res = await taskService.getOne(task.id);
    setSelectedTask(res.data);
    setComments(res.data.commentaires || []);
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    await taskService.addComment(selectedTask.id, newComment.trim());
    setNewComment('');
    const res = await taskService.getOne(selectedTask.id);
    setComments(res.data.commentaires || []);
  }

  async function handleCreateTask(e) {
    e.preventDefault();
    await taskService.create({ ...taskForm, project_id: id });
    setShowTaskModal(false);
    setTaskForm(emptyTask);
    loadTasks();
  }

  if (!project) {
    return (
      <MainLayout>
        <div className="flex-center" style={{ padding: 'var(--space-xxl)' }}><div className="spinner" /></div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="page-header">
        <div>
          <h2>{project.nom}</h2>
          <p className="text-muted">{project.description}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowTaskModal(true)}>+ Nouvelle tâche</button>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 'var(--space-lg)' }}>
        <div className="card"><div className="text-muted" style={{fontSize:'0.8rem'}}>Statut</div><strong>{project.statut}</strong></div>
        <div className="card"><div className="text-muted" style={{fontSize:'0.8rem'}}>Priorité</div><strong>{project.priorite}</strong></div>
        <div className="card"><div className="text-muted" style={{fontSize:'0.8rem'}}>Budget</div><strong>{project.budget} €</strong></div>
        <div className="card"><div className="text-muted" style={{fontSize:'0.8rem'}}>Échéance</div><strong>{project.date_fin ? new Date(project.date_fin).toLocaleDateString('fr-FR') : '—'}</strong></div>
      </div>

      <KanbanBoard tasks={tasks} onTaskUpdated={loadTasks} onTaskClick={openTask} />

      {selectedTask && (
        <div className="modal-backdrop" onClick={() => setSelectedTask(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedTask.nom}</h3>
            <p className="text-muted" style={{ margin: 'var(--space-sm) 0' }}>{selectedTask.description || 'Pas de description.'}</p>
            <div className="flex gap-sm" style={{ marginBottom: 'var(--space-md)' }}>
              <span className={`badge badge-${selectedTask.priorite}`}>{selectedTask.priorite}</span>
              <span className={`badge badge-${selectedTask.statut}`}>{selectedTask.statut}</span>
            </div>

            <h4 style={{ marginBottom: 'var(--space-sm)' }}>Commentaires</h4>
            <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: 'var(--space-md)' }}>
              {comments.map((c) => (
                <div key={c.id} style={{ marginBottom: 'var(--space-sm)' }}>
                  <strong style={{ fontSize: '0.85rem' }}>{c.auteur?.prenom} {c.auteur?.nom} :</strong>{' '}
                  <span style={{ fontSize: '0.85rem' }}>{c.contenu}</span>
                </div>
              ))}
              {comments.length === 0 && <p className="text-muted" style={{ fontSize: '0.85rem' }}>Aucun commentaire.</p>}
            </div>
            <form onSubmit={handleAddComment} className="flex gap-sm">
              <input className="form-input" placeholder="Ajouter un commentaire..." value={newComment} onChange={(e) => setNewComment(e.target.value)} />
              <button className="btn btn-primary" type="submit">Envoyer</button>
            </form>

            <button className="btn btn-secondary btn-block" style={{ marginTop: 'var(--space-lg)' }} onClick={() => setSelectedTask(null)}>Fermer</button>
          </div>
        </div>
      )}

      {showTaskModal && (
        <div className="modal-backdrop" onClick={() => setShowTaskModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Nouvelle tâche</h3>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label className="form-label">Nom</label>
                <input className="form-input" required value={taskForm.nom} onChange={(e) => setTaskForm({ ...taskForm, nom: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} />
              </div>
              <div className="grid grid-2" style={{ gap: 'var(--space-md)' }}>
                <div className="form-group">
                  <label className="form-label">Priorité</label>
                  <select className="form-select" value={taskForm.priorite} onChange={(e) => setTaskForm({ ...taskForm, priorite: e.target.value })}>
                    <option value="basse">Basse</option>
                    <option value="moyenne">Moyenne</option>
                    <option value="haute">Haute</option>
                    <option value="critique">Critique</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Échéance</label>
                  <input className="form-input" type="date" value={taskForm.date_fin} onChange={(e) => setTaskForm({ ...taskForm, date_fin: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-sm" style={{ marginTop: 'var(--space-lg)' }}>
                <button type="button" className="btn btn-secondary btn-block" onClick={() => setShowTaskModal(false)}>Annuler</button>
                <button type="submit" className="btn btn-primary btn-block">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
