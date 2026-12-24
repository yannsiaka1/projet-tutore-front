import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import BoutonEnvoi from '../components/BoutonEnvoi';
import Champ from '../components/Champ';
import MessageFormulaire from '../components/MessageFormulaire';
import PageAcces from '../components/PageAcces';
import { apiClient } from '../services/api';
import { messageErreur } from '../services/erreurs';
import { accueilDuRole, ouvrirSession } from '../services/session';

export default function LoginPage() {
  const navigate = useNavigate();
  const emailInscrit = useLocation().state?.emailInscrit;
  const [formData, setFormData] = useState({ email: emailInscrit ?? '', password: '', code_securite: '' });
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target: { name, value } }) => setFormData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setLoading(true);

    try {
      const { data } = await apiClient.post('/api/auth/login', formData);
      ouvrirSession(data);
      toast.success('Connexion réussie !', {
        position: 'top-right',
        autoClose: 3000,
        style: { backgroundColor: '#27AE60', color: '#FFFFFF', fontSize: '0.875rem' },
      });
      navigate(accueilDuRole(data.role));
    } catch (error) {
      setErreur(
        error.response?.status === 401
          ? 'E-mail, mot de passe ou code de sécurité incorrect.'
          : messageErreur(error, 'La connexion a échoué. Réessayez.')
      );
      setLoading(false);
    }
  };

  return (
    <PageAcces accroche="Vos cours, vos présences et vos documents, au même endroit." titre="Connexion">
      <form onSubmit={handleSubmit} className="space-y-5">
        {emailInscrit && !erreur && (
          <MessageFormulaire type="succes">
            Votre compte est créé. Votre code de sécurité a été envoyé à <strong className="break-all">{emailInscrit}</strong>.
          </MessageFormulaire>
        )}
        {erreur && <MessageFormulaire>{erreur}</MessageFormulaire>}

        <Champ
          label="E-mail" name="email" type="email" autoComplete="username"
          value={formData.email} onChange={handleChange} required
        />
        <Champ
          label="Mot de passe" name="password" type="password" autoComplete="current-password"
          value={formData.password} onChange={handleChange} required
        />
        <Champ
          label="Code de sécurité" name="code_securite" autoComplete="off" spellCheck="false"
          aide="Les 6 caractères reçus par e-mail à l’inscription."
          value={formData.code_securite} onChange={handleChange} required
        />

        <BoutonEnvoi enCours={loading} texteEnCours="Connexion…">Se connecter</BoutonEnvoi>

        <p className="text-sm text-gray-600">
          Pas encore de compte ?{' '}
          <Link to="/register" className="font-semibold text-[#093A5D] underline underline-offset-4 hover:text-[#072C47]">
            Créer un compte
          </Link>
        </p>
      </form>
    </PageAcces>
  );
}
