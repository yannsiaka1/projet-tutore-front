// Message à afficher pour une erreur axios, quelle que soit la forme de la réponse de l'API.
export function messageErreur(error, defaut = 'Une erreur est survenue') {
  if (!error.response) {
    return error.isAxiosError ? 'Serveur injoignable. Vérifiez votre connexion et réessayez.' : error.message || defaut;
  }

  const { status, data } = error.response;
  if (status === 401) return data?.message === 'Identifiants invalides' ? data.message : 'Session expirée, reconnectez-vous';
  if (status === 413) return 'Fichier trop volumineux (20 Mo maximum)';
  if (data?.errors) return Object.values(data.errors).flat().join(', ');
  return data?.message || data?.error || defaut;
}

// Erreurs de validation de l'API rangées par champ : { email: 'Un compte existe déjà…' }
export function erreursParChamp(error) {
  const erreurs = error.response?.data?.errors ?? {};
  return Object.fromEntries(Object.entries(erreurs).map(([champ, messages]) => [champ, [messages].flat()[0]]));
}
