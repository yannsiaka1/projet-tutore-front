import React, { useState } from 'react';
import { FaTools } from 'react-icons/fa';
import { lireRole } from '../services/session';
import SidebarEtudiant from './SidebarEtudiant';
import TopbarEtudiant from './TopbarEtudiant';
import SidebarEnseignant from './SidebarEnseignant';
import TopbarEnseignant from './TopbarEnseignant';
import Sidebar_RA from './Sidebar_RA';
import Topbar from './Topbar';

const MENUS = {
  etudiant: [SidebarEtudiant, TopbarEtudiant],
  enseignant: [SidebarEnseignant, TopbarEnseignant],
  'responsable academique': [Sidebar_RA, Topbar],
};

// Entrées de menu dont l'API n'existe pas encore.
const ModuleIndisponible = ({ titre, message = 'Ce module n’est pas encore disponible.' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [Sidebar, Barre] = MENUS[lireRole()];
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex min-h-screen bg-[#F7F9FC] font-poppins">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="flex-1 flex flex-col">
        <Barre toggleSidebar={toggleSidebar} />
        <main className="flex-1 p-6 sm:p-8 md:p-10 md:pl-20 bg-[#F7F9FC] shadow-inner">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#093A5D] mb-8 flex items-center gap-3 mt-15">
            <FaTools className="w-8 h-8" />
            {titre}
          </h1>
          <div className="text-center text-[#093A5D] text-lg">{message}</div>
        </main>
      </div>
    </div>
  );
};

export default ModuleIndisponible;
