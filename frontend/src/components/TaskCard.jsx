/**
 * components/TaskCard.jsx — Carte de tâche utilisée dans le Kanban et les listes
 */
export default function TaskCard({ task, onClick, draggable, onDragStart }) {
  const isLate = task.date_fin && new Date(task.date_fin) < new Date() && task.statut !== 'termine';

  return (
    <div
      className="task-card"
      draggable={draggable}
      onDragStart={onDragStart}
      onClick={onClick}
      style={{ borderLeftColor: `var(--color-priorite-${task.priorite})` }}
    >
      <div className="task-card-title">{task.nom}</div>
      <div className="task-card-footer">
        <div className="task-card-meta">
          <span className={`badge badge-${task.priorite}`}>{task.priorite}</span>
          {task.date_fin && (
            <span style={{ color: isLate ? 'var(--color-danger)' : undefined }}>
              📅 {new Date(task.date_fin).toLocaleDateString('fr-FR')}
            </span>
          )}
        </div>
        <div className="avatar-stack">
          {(task.assignes || []).slice(0, 3).map((u) => (
            <div key={u.id} className="avatar-mini" title={`${u.prenom} ${u.nom}`}>
              {u.prenom?.[0]}{u.nom?.[0]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
