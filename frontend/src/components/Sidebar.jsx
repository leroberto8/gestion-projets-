/**
 * components/Sidebar.jsx
 * ---------------------------------------------------------------
 * Navigation latérale principale. En mobile, elle devient un panneau
 * coulissant contrôlé par la prop `open` (voir layout.css / responsive.css).
 * ---------------------------------------------------------------
 */
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Tableau de bord', icon: '📊' },
  { to: '/projects', label: 'Projets', icon: '📁' },
  { to: '/tasks', label: 'Mes tâches', icon: '✅' },
  { to: '/messages', label: 'Messages', icon: '💬' },
  { to: '/calendar', label: 'Calendrier', icon: '📅' },
  { to: '/team', label: 'Équipe', icon: '👥' },
  { to: '/reports', label: 'Rapports', icon: '📈' },
  { to: '/notifications', label: 'Notifications', icon: '🔔' },
  { to: '/settings', label: 'Paramètres', icon: '⚙️' },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <span>🗂️</span>
          <span>GestionProjets</span>
        </div>
        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className={`sidebar-overlay ${open ? 'visible' : ''}`} onClick={onClose} />
    </>
  );
}
