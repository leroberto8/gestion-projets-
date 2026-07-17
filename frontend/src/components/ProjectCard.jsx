/**
 * components/ProjectCard.jsx — Carte résumé d'un projet (liste des projets)
 */
import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const tasks = project.Tasks || [];
  const total = tasks.length;
  const done = tasks.filter((t) => t.statut === 'termine').length;
  const progress = total ? Math.round((done / total) * 100) : 0;
  const membres = project.membres || [];

  return (
    <Link to={`/projects/${project.id}`} className="project-card" style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="flex-between">
        <span className={`badge badge-${project.priorite}`}>{project.priorite}</span>
        <span className="text-muted" style={{ fontSize: '0.75rem' }}>{project.statut}</span>
      </div>

      <div className="project-card-title">{project.nom}</div>
      <p className="text-muted" style={{ fontSize: '0.85rem', minHeight: '2.6em', overflow: 'hidden' }}>
        {project.description}
      </p>

      <div className="project-progress-bar">
        <div className="project-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="text-muted" style={{ fontSize: '0.75rem' }}>{progress}% complété · {done}/{total} tâches</div>

      <div className="project-card-footer">
        <div className="avatar-stack">
          {membres.slice(0, 4).map((m) => (
            <div key={m.id} className="avatar-mini" title={`${m.prenom} ${m.nom}`}>
              {m.prenom?.[0]}{m.nom?.[0]}
            </div>
          ))}
        </div>
        {project.budget ? <span className="text-muted" style={{ fontSize: '0.8rem' }}>{project.budget} €</span> : null}
      </div>
    </Link>
  );
}
