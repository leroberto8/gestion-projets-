/**
 * components/Profile.jsx — Formulaire d'édition du profil utilisateur
 */
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { authService } from '../services/auth.service';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ nom: user?.nom || '', prenom: user?.prenom || '', telephone: user?.telephone || '' });
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    const res = await authService.updateProfile(fd);
    setUser(res.data);
    setMessage('Profil mis à jour avec succès.');
    setTimeout(() => setMessage(''), 3000);
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 style={{ marginBottom: 'var(--space-md)' }}>Mon profil</h3>
      {message && <p style={{ color: 'var(--color-success)', marginBottom: 'var(--space-md)' }}>{message}</p>}
      <div className="grid grid-2" style={{ gap: 'var(--space-md)' }}>
        <div className="form-group">
          <label className="form-label">Prénom</label>
          <input className="form-input" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Nom</label>
          <input className="form-input" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Téléphone</label>
        <input className="form-input" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label">Email (non modifiable)</label>
        <input className="form-input" value={user?.email} disabled />
      </div>
      <button className="btn btn-primary" type="submit">Enregistrer</button>
    </form>
  );
}
