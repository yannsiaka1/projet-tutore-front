import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaChalkboardTeacher, FaGraduationCap, FaUserTie } from 'react-icons/fa';
import BoutonEnvoi from '../components/BoutonEnvoi';
import Champ from '../components/Champ';
import MessageFormulaire from '../components/MessageFormulaire';
import PageAcces from '../components/PageAcces';
import { API_URL } from '../config';
import { erreursParChamp, messageErreur } from '../services/erreurs';

const PROFILS = {
  etudiant: { label: 'Étudiant', icone: FaGraduationCap, section: 'Vos études' },
  enseignant: { label: 'Enseignant', icone: FaChalkboardTeacher, section: 'Votre poste' },
  'responsable academique': { label: 'Responsable académique', icone: FaUserTie, section: 'Votre poste' },
};

// L'API exige une date de naissance antérieure à aujourd'hui.
const HIER = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

const champsDuProfil = (profil, { filieres, annees_academiques: annees }) => {
  const poste = [
    { name: 'grade', label: 'Grade' },
    { name: 'specialite', label: 'Spécialité' },
  ];

  switch (profil) {
    case 'etudiant':
      return [
        { name: 'filiere_id', label: 'Filière', options: filieres.map(({ id, nom, niveau }) => ({ id, nom: niveau ? `${nom}, niveau ${niveau}` : nom })) },
        { name: 'annee_academique_id', label: 'Année académique', options: annees },
        { name: 'annee_entree', label: 'Année d’entrée à l’IUT', type: 'number', min: 2000, max: new Date().getFullYear() + 1 },
        { name: 'statut_diplomation', label: 'Statut de diplomation (optionnel)', required: false },
      ];
    case 'enseignant':
      return poste;
    case 'responsable academique':
      return [
        ...poste,
        { name: 'departement', label: 'Département' },
        { name: 'code_invitation', label: 'Code d’invitation', type: 'password', autoComplete: 'off', aide: 'Remis par l’administration de l’IUT.' },
      ];
    default:
      return [];
  }
};

const Section = ({ titre, children }) => (
  <fieldset>
    <legend className="mb-4 text-lg font-semibold text-[#093A5D]">{titre}</legend>
    <div className="grid gap-5 sm:grid-cols-2">{children}</div>
  </fieldset>
);

const RegisterForm = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [options, setOptions] = useState({ filieres: [], annees_academiques: [] });
  const [chargement, setChargement] = useState('en cours');
  const [profil, setProfil] = useState('');
  const [formData, setFormData] = useState({});
  const [erreurs, setErreurs] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const charger = useCallback(() => {
    Promise.all([axios.get(`${API_URL}/api/roles`), axios.get(`${API_URL}/api/auth/options-inscription`)])
      .then(([rolesResponse, optionsResponse]) => {
        setRoles(rolesResponse.data.filter((role) => PROFILS[role.nom]));
        setOptions(optionsResponse.data);
        setChargement('fini');
      })
      .catch(() => setChargement('échec'));
  }, []);

  useEffect(charger, [charger]);

  const champsProfil = champsDuProfil(profil, options);
  const inscriptionsFermees =
    profil === 'etudiant' && (!options.filieres.length || !options.annees_academiques.length);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErreurs((prev) => ({
      ...prev,
      [name]: undefined,
      ...(name === 'password' && { password_confirmation: undefined }),
    }));
  };

  const champ = ({ name, ...props }) => (
    <Champ
      key={name}
      name={name}
      value={formData[name] ?? ''}
      onChange={handleChange}
      erreur={erreurs[name]}
      required
      {...props}
    />
  );

  const signaler = (parChamp, texte) => {
    setErreurs(parChamp);
    setMessage(texte);
    const premier = Object.keys(parChamp).map((nom) => document.querySelector(`form [name="${nom}"]`)).find(Boolean);
    if (premier) premier.focus();
    else window.scrollTo({ top: 0 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (formData.password !== formData.password_confirmation) {
      signaler({ password_confirmation: 'Les deux mots de passe sont différents.' }, '');
      return;
    }

    // Seuls les champs du profil choisi partent, même si un autre profil avait été commencé.
    const communs = ['nom', 'prenom', 'telephone', 'date_naissance', 'email', 'password', 'password_confirmation'];
    const envoyes = [...communs, ...champsProfil.map(({ name }) => name)];
    const donnees = Object.fromEntries(envoyes.map((nom) => [nom, formData[nom] ?? '']));

    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/auth/register`, {
        ...donnees,
        role_id: roles.find((role) => role.nom === profil)?.id,
      });
      window.scrollTo(0, 0);
      navigate('/', { state: { emailInscrit: formData.email.trim() } });
    } catch (error) {
      setLoading(false);
      const parChamp = erreursParChamp(error);
      const inconnus = Object.keys(parChamp).some((nom) => !envoyes.includes(nom));
      const affichables = Object.keys(parChamp).length > 0 && !inconnus;
      signaler(parChamp, affichables ? '' : messageErreur(error, 'L’inscription a échoué. Réessayez.'));
    }
  };

  return (
    <PageAcces accroche="Un seul compte pour suivre votre année à l’IUT de Douala." titre="Créer un compte">
      <form onSubmit={handleSubmit} className="space-y-8">
        {message && <MessageFormulaire>{message}</MessageFormulaire>}

        {chargement === 'échec' && (
          <MessageFormulaire>
            Le formulaire n’a pas pu se charger. Vérifiez votre connexion.{' '}
            <button
              type="button"
              onClick={() => { setChargement('en cours'); charger(); }}
              className="font-semibold underline underline-offset-4"
            >
              Réessayer
            </button>
          </MessageFormulaire>
        )}

        <fieldset>
          <legend className="mb-4 text-lg font-semibold text-[#093A5D]">Vous êtes</legend>
          {chargement === 'en cours' && <p role="status" className="text-sm text-gray-600">Chargement des profils…</p>}
          <div className="grid gap-3 sm:grid-cols-3">
            {roles.map((role) => {
              const { label, icone: Icone } = PROFILS[role.nom];
              return (
                <label
                  key={role.id}
                  className="relative flex cursor-pointer items-center gap-3 rounded-lg border border-gray-300 bg-white p-3 text-sm font-medium text-[#093A5D] transition hover:border-[#093A5D] has-checked:border-[#093A5D] has-checked:bg-[#093A5D] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#093A5D] sm:flex-col sm:items-start"
                >
                  <input
                    type="radio" name="role" value={role.nom} required className="sr-only"
                    checked={profil === role.nom} onChange={() => setProfil(role.nom)}
                  />
                  <Icone className="h-5 w-5 shrink-0" />
                  {label}
                </label>
              );
            })}
          </div>
        </fieldset>

        {inscriptionsFermees && (
          <MessageFormulaire>
            Aucune filière ou année n’est encore ouverte. Contactez votre responsable académique avant de vous inscrire.
          </MessageFormulaire>
        )}

        {profil && !inscriptionsFermees && (
          <>
            <Section titre="Votre identité">
              {champ({ name: 'nom', label: 'Nom', autoComplete: 'family-name' })}
              {champ({ name: 'prenom', label: 'Prénom', autoComplete: 'given-name' })}
              {champ({ name: 'date_naissance', label: 'Date de naissance', type: 'date', max: HIER, autoComplete: 'bday' })}
              {champ({ name: 'telephone', label: 'Téléphone', type: 'tel', maxLength: 20, autoComplete: 'tel' })}
            </Section>

            <Section titre={PROFILS[profil].section}>{champsProfil.map(champ)}</Section>

            <Section titre="Vos identifiants">
              {champ({ name: 'email', label: 'E-mail', type: 'email', autoComplete: 'username', className: 'sm:col-span-2', aide: 'Votre code de sécurité y sera envoyé. Il vous sera demandé à chaque connexion.' })}
              {champ({ name: 'password', label: 'Mot de passe', type: 'password', minLength: 8, autoComplete: 'new-password', aide: '8 caractères minimum.' })}
              {champ({ name: 'password_confirmation', label: 'Confirmer le mot de passe', type: 'password', autoComplete: 'new-password' })}
            </Section>

            <BoutonEnvoi enCours={loading} texteEnCours="Création du compte…">Créer mon compte</BoutonEnvoi>
          </>
        )}

        <p className="text-sm text-gray-600">
          Déjà un compte ?{' '}
          <Link to="/" className="font-semibold text-[#093A5D] underline underline-offset-4 hover:text-[#072C47]">
            Se connecter
          </Link>
        </p>
      </form>
    </PageAcces>
  );
};

export default RegisterForm;
