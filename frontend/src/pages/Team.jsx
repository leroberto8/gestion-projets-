/**
 * pages/Team.jsx — Gestion des équipes et de leurs membres
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import { teamService } from '../services/team.service';
import { userService } from '../services/user.service';

export default function Team() {
  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ nom: '', description: '' });

  function loadTeams() {
    teamService.getAll().then((res) => setTeams(res.data));
  }

  useEffect(() => {
    loadTeams();
    userService.getAll().then((res) => setUsers(res.data));
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await teamService.create(form);
    setShowModal(false);
    setForm({ nom: '', description: '' });
    loadTeams();
  }

  async function handleAddMember(teamId, userId) {
    if (!userId) return;
    await teamService.addMember(teamId, userId);
    loadTeams();
  }

  return (
    <MainLayout>
      <div className="page-header">
        <h2>Équipes</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Nouvelle équipe</button>
      </div>

      <div className="grid grid-3">
        {teams.map((team) => (
          <div key={team.id} className="card">
            <h3>{team.nom}</h3>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: 'var(--space-md)' }}>{team.description}</p>

            <div style={{ marginBottom: 'var(--space-md)' }}>
              {(team.membres || []).map((m) => (
                <div key={m.id} className="flex gap-sm" style={{ alignItems: 'center', marginBottom: '6px' }}>
                  <div className="avatar-mini">{m.prenom?.[0]}{m.nom?.[0]}</div>
                  <span style={{ fontSize: '0.85rem' }}>{m.prenom} {m.nom}</span>
                </div>
              ))}
              {(team.membres || []).length === 0 && <p className="text-muted" style={{ fontSize: '0.8rem' }}>Aucun membre pour l'instant.</p>}
            </div>

            <select className="form-select" defaultValue="" onChange={(e) => handleAddMember(team.id, e.target.value)}>
              <option value="">+ Ajouter un membre</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.prenom} {u.nom}</option>)}
            </select>
          </div>
        ))}
        {teams.length === 0 && <div className="empty-state">Aucune équipe créée.</div>}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Nouvelle équipe</h3>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label className="form-label">Nom de l'équipe</label>
                <input className="form-input" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="flex gap-sm">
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
