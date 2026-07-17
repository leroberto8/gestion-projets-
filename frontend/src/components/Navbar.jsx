/**
 * components/Navbar.jsx
 * ---------------------------------------------------------------
 * Barre supérieure : bouton menu (mobile), recherche, cloche de
 * notifications, avatar utilisateur avec menu déroulant.
 * ---------------------------------------------------------------
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { notificationService } from '../services/notification.service';

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let mounted = true;
    notificationService
      .getAll()
      .then((res) => {
        if (mounted) setUnread(res.data.filter((n) => !n.lu).length);
      })
      .catch(() => {});
    return () => { mounted = false; };
  }, []);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const initials = user ? `${user.prenom?.[0] || ''}${user.nom?.[0] || ''}`.toUpperCase() : '';

  return (
    <header className="navbar">
      <button className="navbar-menu-btn" onClick={onToggleSidebar} aria-label="Ouvrir le menu">
        ☰
      </button>

      <div className="navbar-search">
        <input className="form-input" type="search" placeholder="Rechercher un projet, une tâche..." />
      </div>

      <div className="navbar-actions">
        <button
          className={unread > 0 ? 'notification-dot' : ''}
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          style={{ fontSize: '1.3rem' }}
        >
          🔔
        </button>

        <div style={{ position: 'relative' }}>
          <button className="navbar-avatar" onClick={() => setMenuOpen((v) => !v)}>
            {user?.photo ? <img src={user.photo} alt="avatar" /> : initials}
          </button>

          {menuOpen && (
            <div
              className="card"
              style={{ position: 'absolute', right: 0, top: '48px', width: '200px', zIndex: 60, padding: 'var(--space-sm)' }}
            >
              <div style={{ padding: 'var(--space-sm)' }}>
                <strong>{user?.prenom} {user?.nom}</strong>
                <div className="text-muted" style={{ fontSize: '0.75rem' }}>{user?.role}</div>
              </div>
              <button className="btn btn-secondary btn-block btn-sm" onClick={() => { setMenuOpen(false); navigate('/settings'); }}>
                Mon profil
              </button>
              <button className="btn btn-danger btn-block btn-sm" style={{ marginTop: 6 }} onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
