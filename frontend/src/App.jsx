/**
 * App.jsx — Composant racine : fournit le contexte d'authentification
 * et délègue tout le rendu de page au routeur applicatif.
 */
import { AuthProvider } from './context/AuthContext.jsx';
import AppRouter from './router/index.jsx';

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
