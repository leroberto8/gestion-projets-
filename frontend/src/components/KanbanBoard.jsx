/**
 * components/KanbanBoard.jsx
 * ---------------------------------------------------------------
 * Tableau Kanban avec glisser-déposer natif HTML5 (aucune librairie
 * externe nécessaire). Chaque colonne correspond à un statut de tâche.
 * ---------------------------------------------------------------
 */
import { useState } from 'react';
import TaskCard from './TaskCard.jsx';
import { taskService } from '../services/task.service';

const COLUMNS = [
  { key: 'a_faire', label: 'À faire' },
  { key: 'en_cours', label: 'En cours' },
  { key: 'en_revision', label: 'En révision' },
  { key: 'termine', label: 'Terminé' },
];

export default function KanbanBoard({ tasks, onTaskUpdated, onTaskClick }) {
  const [dragOverCol, setDragOverCol] = useState(null);

  function handleDrop(e, statut) {
    e.preventDefault();
    setDragOverCol(null);
    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;

    // Mise à jour optimiste côté serveur ; le parent recharge la liste ensuite
    taskService.updateStatus(taskId, statut).then(() => onTaskUpdated && onTaskUpdated());
  }

  return (
    <div className="kanban-board">
      {COLUMNS.map((col) => {
        const columnTasks = tasks.filter((t) => t.statut === col.key);
        return (
          <div key={col.key} className="kanban-column">
            <div className="kanban-column-header">
              <span>{col.label}</span>
              <span className="badge" style={{ background: 'var(--color-border)', color: 'var(--color-text)' }}>
                {columnTasks.length}
              </span>
            </div>
            <div
              className={`kanban-column-body${dragOverCol === col.key ? ' drag-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOverCol(col.key); }}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={(e) => handleDrop(e, col.key)}
            >
              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id)}
                  onClick={() => onTaskClick && onTaskClick(task)}
                />
              ))}
              {columnTasks.length === 0 && (
                <div className="text-muted" style={{ fontSize: '0.8rem', padding: 'var(--space-md)' }}>
                  Aucune tâche
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
