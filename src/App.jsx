import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RouteProtegee from './components/RouteProtegee';
import Register from './pages/Register';
import DashboardEtudiant from './pages/Dashboard_etudiant';
import DashboardEnseignant from './pages/DashboardEnseignant';
import Dashboard_RA from './pages/Dashboard_RA';
import LoginPage from './pages/Login';
import ConfigAcademique from './pages/ConfigAcademique';
import Filiere_RA from './pages/Filiere_RA';
import Gestion_UE from './pages/Gestion_UE';
import MesClasses from './pages/MesClasses';
import Cours_RA from './pages/Cours_RA';
import Appel_RA from './pages/Appel_RA';
import Presence_RA from './pages/Presence_RA';
import Document_RA from './pages/Document_RA';
import TeleverserCours from './pages/TeleverserCours';
import FaireAppel from './pages/FaireAppel';
import MarquerPresences from './pages/MarquerPresences';
import UploadDocumentEnseignants from './pages/UploadDocumentEnseignants';
import MesDocuments from './pages/MesDocuments';
import CoursEtudiant from './pages/CoursEtudiant';
import Rapport from './pages/RapportEtudiant';
import ModuleIndisponible from './pages/ModuleIndisponible';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const notifications = (
  <ModuleIndisponible titre="Notifications" message="Vos notifications s’ouvrent avec la cloche, en haut de la page." />
);

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        <Route element={<RouteProtegee role="responsable academique" />}>
          <Route path="/dashboard_responsable" element={<Dashboard_RA />} />
          <Route path="/responsable/config-academique" element={<ConfigAcademique />} />
          <Route path="/responsable/filieres" element={<Filiere_RA />} />
          <Route path="/responsable/enseignement" element={<Gestion_UE />} />
          <Route path="/responsable/classes" element={<MesClasses />} />
          <Route path="/responsable/cours" element={<Cours_RA />} />
          <Route path="/responsable/appels/valider" element={<Appel_RA />} />
          <Route path="/responsable/presences/salle" element={<Presence_RA />} />
          <Route path="/responsable/documents" element={<Document_RA />} />
          <Route path="/responsable/documents/enseignants" element={<UploadDocumentEnseignants />} />
          <Route path="/responsable/notes" element={<ModuleIndisponible titre="Notes" />} />
        </Route>

        <Route element={<RouteProtegee role="enseignant" />}>
          <Route path="/dashboard_enseignant" element={<DashboardEnseignant />} />
          <Route path="/enseignant/televerser_cours" element={<TeleverserCours />} />
          <Route path="/enseignant/faire-appel" element={<FaireAppel />} />
          <Route path="/faire-appel/presences/:appel_id" element={<MarquerPresences />} />
          <Route path="/enseignant/mes-documents" element={<MesDocuments />} />
          <Route path="/enseignant/notes" element={<ModuleIndisponible titre="Saisir note" />} />
          <Route path="/enseignant/notifications" element={notifications} />
        </Route>

        <Route element={<RouteProtegee role="etudiant" />}>
          <Route path="/dashboard_etudiant" element={<DashboardEtudiant />} />
          <Route path="/etudiant/cours" element={<CoursEtudiant />} />
          <Route path="/etudiant/rapport" element={<Rapport />} />
          <Route path="/etudiant/notes" element={<ModuleIndisponible titre="Notes" />} />
          <Route path="/etudiant/requetes" element={<ModuleIndisponible titre="Requêtes" />} />
          <Route path="/etudiant/diplomation" element={<ModuleIndisponible titre="Diplomation" />} />
          <Route path="/etudiant/notifications" element={notifications} />
        </Route>

        <Route path="*" element={<div>Page non trouvée</div>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
