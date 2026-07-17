/**
 * components/MainLayout.jsx
 * ---------------------------------------------------------------
 * Structure commune à toutes les pages privées : Sidebar + Navbar +
 * zone de contenu + Footer. Gère l'ouverture/fermeture de la sidebar
 * en mode mobile.
 * ---------------------------------------------------------------
 */
import { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />
        <div className="page-content">{children}</div>
        <Footer />
      </div>
    </div>
  );
}
