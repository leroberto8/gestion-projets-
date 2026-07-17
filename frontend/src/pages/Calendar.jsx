/**
 * pages/Calendar.jsx — Vue calendrier mensuelle simplifiée des tâches
 * (grille responsive en CSS pur, sans dépendance externe lourde).
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import { taskService } from '../services/task.service';

function getMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const startWeekday = (firstDay.getDay() + 6) % 7; // Lundi = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < startWeekday; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);
  return days;
}

export default function Calendar() {
  const today = new Date();
  const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    taskService.getAll().then((res) => setTasks(res.data));
  }, []);

  const days = getMonthGrid(current.year, current.month);
  const tasksByDay = {};
  tasks.forEach((t) => {
    if (!t.date_fin) return;
    const d = new Date(t.date_fin);
    if (d.getFullYear() === current.year && d.getMonth() === current.month) {
      tasksByDay[d.getDate()] = tasksByDay[d.getDate()] || [];
      tasksByDay[d.getDate()].push(t);
    }
  });

  function changeMonth(delta) {
    let month = current.month + delta, year = current.year;
    if (month < 0) { month = 11; year--; }
    if (month > 11) { month = 0; year++; }
    setCurrent({ year, month });
  }

  const monthName = new Date(current.year, current.month).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <MainLayout>
      <div className="page-header">
        <h2>Calendrier</h2>
        <div className="flex gap-sm">
          <button className="btn btn-secondary btn-sm" onClick={() => changeMonth(-1)}>← Précédent</button>
          <strong style={{ textTransform: 'capitalize' }}>{monthName}</strong>
          <button className="btn btn-secondary btn-sm" onClick={() => changeMonth(1)}>Suivant →</button>
        </div>
      </div>

      <div className="card">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
            <div key={d} className="text-center text-muted" style={{ fontSize: '0.8rem', padding: '6px' }}>{d}</div>
          ))}
          {days.map((d, i) => (
            <div key={i} style={{ minHeight: '90px', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '6px', fontSize: '0.75rem' }}>
              {d && <div style={{ fontWeight: 600, marginBottom: '4px' }}>{d}</div>}
              {d && (tasksByDay[d] || []).map((t) => (
                <div key={t.id} className={`badge badge-${t.priorite}`} style={{ display: 'block', marginBottom: '2px', fontSize: '0.65rem' }}>
                  {t.nom}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
