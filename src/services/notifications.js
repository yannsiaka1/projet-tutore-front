import axios from 'axios';
import { API_URL } from '../config';

const EVENEMENT = 'notification-ajoutee';

// Garde une trace de l'action dans la cloche. Un échec ici n'annule pas l'action, déjà faite.
export async function notifier(message) {
  try {
    const { data } = await axios.post(
      `${API_URL}/api/notifications`,
      { message: message.slice(0, 255) },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
    window.dispatchEvent(new CustomEvent(EVENEMENT, { detail: data }));
  } catch (error) {
    console.error('Notification non enregistrée', error);
  }
}

// Appelle `ajouter` à chaque nouvelle notification ; renvoie la fonction qui arrête l'écoute.
export function ecouterNotifications(ajouter) {
  const recevoir = (event) => ajouter(event.detail);
  window.addEventListener(EVENEMENT, recevoir);
  return () => window.removeEventListener(EVENEMENT, recevoir);
}
