import axios from 'axios';
import { API_URL } from '../config';

const ACCUEILS = {
  etudiant: '/dashboard_etudiant',
  enseignant: '/dashboard_enseignant',
  'responsable academique': '/dashboard_responsable',
};

export const lireRole = () => localStorage.getItem('role');
export const accueilDuRole = (role) => ACCUEILS[role] ?? '/';

export function ouvrirSession({ access_token, utilisateur, role }) {
  localStorage.setItem('token', access_token);
  localStorage.setItem('user', JSON.stringify(utilisateur));
  localStorage.setItem('role', role);
}

export function fermerSession() {
  ['token', 'user', 'role'].forEach((cle) => localStorage.removeItem(cle));
}

// Ferme la session tout de suite à l'écran, puis révoque le jeton côté serveur.
export function deconnecter() {
  const token = localStorage.getItem('token');
  fermerSession();
  if (token) {
    axios
      .post(`${API_URL}/api/auth/logout`, {}, { headers: { Authorization: `Bearer ${token}` } })
      .catch((error) => console.error('Révocation du jeton impossible', error));
  }
}

// Jeton expiré ou révoqué : retour à la connexion au lieu d'une page vide.
export function surveillerExpiration() {
  axios.interceptors.response.use(undefined, (error) => {
    if (error.response?.status === 401 && localStorage.getItem('token')) {
      fermerSession();
      window.location.assign('/');
    }
    return Promise.reject(error);
  });
}
