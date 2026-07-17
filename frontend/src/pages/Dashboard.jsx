/**
 * pages/Dashboard.jsx
 * ---------------------------------------------------------------
 * Tableau de bord personnalisé : statistiques clés + aperçu des
 * projets récents. Adapté au rôle de l'utilisateur connecté.
 * ---------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import DashboardCard from '../components/DashboardCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { dashboardService } from '../services/dashboard.service';
import { projectService } from '../services/project.service';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([dashboardService.getStats(), projectService.getAll()])
      .then(([statsRes, projectsRes]) => {
        setStats(statsRes.data);
        setProjects(projectsRes.data.slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <MainLayout>
      <div className="page-header">
        <div>
          <h2>Bonjour, {user?.prenom} 👋</h2>
          <p className="text-muted">Voici un aperçu de votre activité aujourd'hui.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex-center" style={{ padding: 'var(--space-xxl)' }}><div className="spinner" /></div>
      ) : (
        <>
          <div className="grid grid-4" style={{ marginBottom: 'var(--space-xl)' }}>
            <DashboardCard icon="📁" label="Projets totaux" value={stats?.total_projets ?? 0} color="#4f46e5" />
            <DashboardCard icon="🚀" label="Projets actifs" value={stats?.projets_actifs ?? 0} color="#14b8a6" />
            <DashboardCard icon="✅" label="Mes tâches" value={stats?.mes_taches ?? 0} color="#3b82f6" />
            <DashboardCard icon="⚠️" label="Tâches en retard" value={stats?.mes_taches_en_retard ?? 0} color="#ef4444" />
          </div>

          <div className="page-header">
            <h3>Projets récents</h3>
          </div>
          <div className="grid grid-3">
            {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
            {projects.length === 0 && (
              <div className="empty-state">Aucun projet pour le moment. Créez votre premier projet !</div>
            )}
          </div>
        </>
      )}
    </MainLayout>
  );
}
