import React from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import archiverIcon from '../../assets/icons/archiver_icin.svg';
import nonLuIcon from '../../assets/icons/non_lu_chat_icon.svg';
import flashExample from '../../assets/images/flash_image_1.png';
import { useNavigate } from 'react-router-dom'; // 🔽 ajouter ceci

// 🎨 Couleurs dynamiques selon le status
const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'en attente':
      return 'bg-[#FF8800]';
    case 'accepté':
    case 'confirmé':
      return 'bg-[#198038]';
    case 'annulé':
    case 'décliné':
    case 'decliné':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

const ProjectSidebar = ({ setShowLeftSidebar, loading, projects }) => {
  const navigate = useNavigate(); // 🔽 hook react-router

  const handleProjectClick = (id) => {
    navigate(`/projects?id=${id}`);
  };

  return (
    <div className="w-full h-full bg-black text-white flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3">
        <h2 className="text-lg font-medium">Projets</h2>
        <button
          className="bg-[#1A1A1A] w-8 h-8 rounded-full flex justify-center items-center"
          onClick={() => setShowLeftSidebar(false)}
        >
          <img src={closeIcon} alt="Close" className="w-2.5" />
        </button>
      </div>

      {/* Loader */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-1 px-2 py-4 scrollbar-hide">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 px-2 rounded-lg cursor-pointer"
              onClick={() => handleProjectClick(project._id)}
            >
              <div className="w-12 h-12 rounded-lg bg-gray-700 overflow-hidden">
                <img
                  src={project.couverture || flashExample}
                  alt="project"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 border-b border-white/10 pb-6">
                <div className="flex justify-between items-center">
                  <p className="font-normal text-sm line-clamp-1">
                    {project.type_validation === 'without suggestion'
                      ? 'Projet personnalisé'
                      : 'Flash'}
                  </p>
                  <span
                    className={`text-xs text-white px-2 py-0.5 rounded-full ${getStatusColor(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-xs text-white/70">
                  {project.date
                    ? `Rendez-vous le ${new Date(project.date).toLocaleDateString('fr-FR')}`
                    : 'Rendez-vous à définir'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom actions */}
      <div className="px-4 py-4 space-y-3">
        <p className="text-md font-semibold">Conversation</p>
        <div className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
          <img src={nonLuIcon} alt="non lu" className="w-4 h-4" />
          <p>Marquer comme non lu</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
          <img src={archiverIcon} alt="archiver" className="w-4 h-4" />
          <p>Archiver</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectSidebar;
