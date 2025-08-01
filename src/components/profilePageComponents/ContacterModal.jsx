import React from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import flashIcon from '../../assets/icons/flashModal.png';
import crayonIcon from '../../assets/icons/crayonModal.png';

const ContacterModal = ({ 
  onClose, 
  setPersoProjectModal, 
  openGallery, 
  closeFullScreenModal // 🔹 on ajoute la prop
}) => {

  // Fonction de fermeture
  const handleClose = () => {
    // Si on a fourni la fonction du FullScreenModal, on l'appelle
    if (closeFullScreenModal) closeFullScreenModal();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[1.5px]"
      onClick={handleClose} // Ferme quand on clique en dehors
    >
      <div
        className="bg-black text-white rounded-2xl pt-8 pb-10 w-[28.125rem] h-[13.0624rem] shadow-lg relative"
        onClick={(e) => e.stopPropagation()} // Empêche de fermer si on clique à l'intérieur
      >
        {/* Header */}
        <div className="flex items-center justify-between w-full px-[1.19rem] mb-6">
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold text-center w-full">
            Que veux-tu faire ?
          </p>
          <button onClick={handleClose} className="right-0 text-white text-lg">
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        {/* Options */}
        <div className="flex justify-between items-center gap-4 px-[1.19rem]">
          <button
            className="flex-1 flex flex-col items-center gap-4 "
            onClick={() => {
              openGallery('flash');
              handleClose();
            }}
          >
            <img src={flashIcon} alt="" />
            <p className="text-white font-inter text-[1rem] font-medium leading-normal">
              Réserver un flash
            </p>
          </button>

          <div className="w-[1px] h-10 bg-white/20" />

          <button
            className="flex-1 flex flex-col items-center gap-4"
            onClick={() => {
              setPersoProjectModal(true);
              handleClose();
            }}
          >
            <img src={crayonIcon} alt="" />
            <p className="text-white font-inter text-[1rem] font-medium leading-normal">
              Créer mon projet
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContacterModal;
