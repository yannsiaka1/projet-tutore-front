import { Navigate, Outlet } from 'react-router-dom';
import { accueilDuRole, lireRole } from '../services/session';

// Sans session : connexion. Avec un autre rôle : son propre tableau de bord.
const RouteProtegee = ({ role }) => {
  const roleActuel = lireRole();
  if (!localStorage.getItem('token') || !roleActuel) return <Navigate to="/" replace />;
  if (roleActuel !== role) return <Navigate to={accueilDuRole(roleActuel)} replace />;
  return <Outlet />;
};

export default RouteProtegee;
