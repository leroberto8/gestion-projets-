/**
 * pages/Tasks.jsx — Liste de toutes les tâches assignées à l'utilisateur connecté
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import { taskService } from '../services/task.service';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService.getAll().then((res) => setTasks(res.data)).finally(() => setLoading(false));
  }, []);

  async function handleStatusChange(taskId, statut) {
    await taskService.updateStatus(taskId, statut);
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, statut } : t)));
  }

  return (
    <MainLayout>
      <div className="page-header"><h2>Mes tâches</h2></div>

      {loading ? (
        <div className="flex-center" style={{ padding: 'var(--space-xxl)' }}><div className="spinner" /></div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tâche</th>
                <th>Priorité</th>
                <th>Échéance</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t) => (
                <tr key={t.id}>
                  <td>{t.nom}</td>
                  <td><span className={`badge badge-${t.priorite}`}>{t.priorite}</span></td>
                  <td>{t.date_fin ? new Date(t.date_fin).toLocaleDateString('fr-FR') : '—'}</td>
                  <td>
                    <select className="form-select" value={t.statut} onChange={(e) => handleStatusChange(t.id, e.target.value)}>
                      <option value="a_faire">À faire</option>
                      <option value="en_cours">En cours</option>
                      <option value="en_revision">En révision</option>
                      <option value="termine">Terminé</option>
                    </select>
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr><td colSpan={4} className="empty-state">Aucune tâche pour le moment.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </MainLayout>
  );
}
