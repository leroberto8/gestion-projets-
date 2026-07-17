/**
 * pages/Settings.jsx — Paramètres du compte et de l'application
 */
import { useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import Profile from '../components/Profile.jsx';
import { authService } from '../services/auth.service';

export default function Settings() {
  const [pwd, setPwd] = useState({ ancien_mot_de_passe: '', nouveau_mot_de_passe: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleChangePassword(e) {
    e.preventDefault();
    setError('');
    try {
      await authService.changePassword(pwd);
      setMessage('Mot de passe modifié avec succès.');
      setPwd({ ancien_mot_de_passe: '', nouveau_mot_de_passe: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du changement de mot de passe.');
    }
  }

  return (
    <MainLayout>
      <div className="page-header"><h2>Paramètres</h2></div>

      <div className="grid grid-2">
        <Profile />

        <form onSubmit={handleChangePassword} className="card">
          <h3 style={{ marginBottom: 'var(--space-md)' }}>Changer le mot de passe</h3>
          {message && <p style={{ color: 'var(--color-success)', marginBottom: 'var(--space-md)' }}>{message}</p>}
          {error && <p className="form-error" style={{ marginBottom: 'var(--space-md)' }}>{error}</p>}
          <div className="form-group">
            <label className="form-label">Ancien mot de passe</label>
            <input className="form-input" type="password" required value={pwd.ancien_mot_de_passe} onChange={(e) => setPwd({ ...pwd, ancien_mot_de_passe: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Nouveau mot de passe</label>
            <input className="form-input" type="password" required minLength={8} value={pwd.nouveau_mot_de_passe} onChange={(e) => setPwd({ ...pwd, nouveau_mot_de_passe: e.target.value })} />
          </div>
          <button className="btn btn-primary" type="submit">Mettre à jour</button>
        </form>
      </div>
    </MainLayout>
  );
}
