/**
 * pages/Reports.jsx
 * ---------------------------------------------------------------
 * Génération et consultation des rapports de projet, avec des
 * graphiques (recharts) : répartition des tâches par statut,
 * temps estimé vs temps réel, et taux d'avancement global.
 * ---------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import MainLayout from '../components/MainLayout.jsx';
import { projectService } from '../services/project.service';
import { reportService } from '../services/report.service';

const STATUS_COLORS = {
  'Terminées': '#22c55e',
  'En cours': '#3b82f6',
  'En retard': '#ef4444',
  'Restantes': '#94a3b8',
};

export default function Reports() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [reports, setReports] = useState([]);
  const [type, setType] = useState('projet');

  useEffect(() => {
    projectService.getAll().then((res) => setProjects(res.data));
  }, []);

  useEffect(() => {
    if (selectedProject) {
      reportService.getByProject(selectedProject).then((res) => setReports(res.data));
    } else {
      setReports([]);
    }
  }, [selectedProject]);

  async function handleGenerate() {
    if (!selectedProject) return;
    await reportService.generate({ project_id: selectedProject, type });
    const res = await reportService.getByProject(selectedProject);
    setReports(res.data);
  }

  return (
    <MainLayout>
      <div className="page-header"><h2>Rapports</h2></div>

      <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
        <div className="grid grid-3" style={{ alignItems: 'end' }}>
          <div className="form-group">
            <label className="form-label">Projet</label>
            <select className="form-select" value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)}>
              <option value="">Sélectionner un projet</option>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Type de rapport</label>
            <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="journalier">Journalier</option>
              <option value="hebdomadaire">Hebdomadaire</option>
              <option value="mensuel">Mensuel</option>
              <option value="projet">Projet</option>
              <option value="budgetaire">Budgétaire</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleGenerate} disabled={!selectedProject}>Générer le rapport</button>
        </div>
      </div>

      {reports.map((r) => <ReportCharts key={r.id} report={r} />)}

      {selectedProject && reports.length === 0 && (
        <div className="empty-state">Aucun rapport généré pour ce projet. Cliquez sur "Générer le rapport" ci-dessus.</div>
      )}
      {!selectedProject && (
        <div className="empty-state">Sélectionnez un projet pour voir ou générer ses rapports graphiques.</div>
      )}
    </MainLayout>
  );
}

/**
 * ReportCharts — Bloc graphique pour un rapport donné : camembert de
 * répartition des tâches, barres temps estimé/réel, et taux d'avancement.
 */
function ReportCharts({ report }) {
  const c = report.contenu || {};

  const pieData = [
    { name: 'Terminées', value: c.taches_terminees || 0 },
    { name: 'En retard', value: c.taches_en_retard || 0 },
    { name: 'En cours', value: Math.max((c.taches_en_cours || 0) - (c.taches_en_retard || 0), 0) },
    {
      name: 'Restantes',
      value: Math.max(
        (c.total_taches || 0) - (c.taches_terminees || 0) - (c.taches_en_cours || 0),
        0
      ),
    },
  ].filter((d) => d.value > 0);

  const barData = [
    { name: 'Temps (heures)', Estimé: c.temps_estime_total || 0, Réel: c.temps_reel_total || 0 },
  ];

  return (
    <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
      <div className="flex-between" style={{ marginBottom: 'var(--space-md)', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
        <div>
          <h4>{report.titre}</h4>
          <p className="text-muted" style={{ fontSize: '0.8rem' }}>
            {new Date(report.created_at).toLocaleString('fr-FR')} — {report.type}
          </p>
        </div>
        <div className="dashboard-card" style={{ padding: 'var(--space-sm) var(--space-md)', border: 'none' }}>
          <div>
            <div className="dashboard-card-value" style={{ fontSize: '1.4rem' }}>{c.pourcentage_avancement || 0}%</div>
            <div className="dashboard-card-label">Avancement global</div>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Camembert : répartition des tâches par statut */}
        <div className="chart-card">
          <h5 className="text-muted" style={{ marginBottom: 'var(--space-sm)', fontSize: '0.85rem' }}>Répartition des tâches</h5>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#8884d8'} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Aucune tâche à afficher.</p>
          )}
        </div>

        {/* Barres : temps estimé vs temps réel */}
        <div className="chart-card">
          <h5 className="text-muted" style={{ marginBottom: 'var(--space-sm)', fontSize: '0.85rem' }}>Temps estimé vs temps réel</h5>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Estimé" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Réel" fill="#14b8a6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginTop: 'var(--space-md)' }}>
        <MiniStat label="Total tâches" value={c.total_taches} />
        <MiniStat label="Terminées" value={c.taches_terminees} color="#22c55e" />
        <MiniStat label="En retard" value={c.taches_en_retard} color="#ef4444" />
        <MiniStat label="Budget" value={`${c.budget ?? 0} €`} color="#4f46e5" />
      </div>
    </div>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div className="card" style={{ padding: 'var(--space-md)', textAlign: 'center' }}>
      <div style={{ fontSize: '1.3rem', fontWeight: 700, color: color || 'var(--color-text)' }}>{value ?? 0}</div>
      <div className="text-muted" style={{ fontSize: '0.75rem' }}>{label}</div>
    </div>
  );
}
