/**
 * components/ProtectedRoute.jsx
 * ---------------------------------------------------------------
 * Empêche l'accès aux pages privées si l'utilisateur n'est pas
 * authentifié. Affiche un loader pendant la vérification initiale.
 * ---------------------------------------------------------------
 */
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex-center" style={{ height: '100vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
