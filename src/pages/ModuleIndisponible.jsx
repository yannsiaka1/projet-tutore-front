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
      <div className="flex-1 flex flex-col pt-16">
        <Barre toggleSidebar={toggleSidebar} />
        <main className="flex-1 p-4 sm:p-6 md:p-8 bg-[#F7F9FC]">
          <h1 className="text-xl sm:text-2xl font-bold text-[#093A5D] mb-6 flex items-center gap-2">
            <FaTools className="w-6 h-6" />
            {titre}
          </h1>
          <p className="text-gray-600">{message}</p>
        </main>
      </div>
    </div>
  );
};

export default ModuleIndisponible;
