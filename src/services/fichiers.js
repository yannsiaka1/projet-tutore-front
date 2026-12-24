import axios from 'axios';
import { API_URL } from '../config';

const CHEMINS = {
  document: (id) => `/api/documents/download/${id}`,
  rapport: (id) => `/api/rapports-stage/${id}/download`,
};

// Les fichiers ne sont servis qu'à travers l'API, avec le jeton : un simple lien ne suffit pas.
export async function telecharger(source, id, nom, extension) {
  const { data } = await axios.get(`${API_URL}${CHEMINS[source](id)}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    responseType: 'blob',
  });
  const url = window.URL.createObjectURL(data);
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = `${nom}.${extension}`;
  lien.click();
  window.URL.revokeObjectURL(url);
}
