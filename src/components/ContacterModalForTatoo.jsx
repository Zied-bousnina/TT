import React from 'react';
import closeIcon from '../assets/icons/Icon_close.svg';
import flashIcon from '../assets/icons/flashModal.png';
import crayonIcon from '../assets/icons/crayonModal.png';

const ContacterModalForTatoo = ({ onClose, onFlash, onProjet }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[1.5px]">
      <div className="bg-black text-white rounded-2xl pt-8 pb-10 w-[28.125rem] h-[13.0624rem] shadow-lg relative">
        {/* Header */}
        <div className="flex items-center justify-between w-full px-[1.19rem] mb-6">
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold text-center w-full">
            Que veux-tu faire ?
          </p>
          <button onClick={onClose} className="right-0 text-white text-lg">
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        {/* Boutons */}
        <div className="flex justify-between items-center gap-4 px-[1.19rem]">
          <button
            className="flex-1 flex flex-col items-center gap-4"
            onClick={() => {
              onClose();
              onFlash(); // 🔹 Aller réserver un flash
            }}
          >
            <img src={flashIcon} alt="" />
            <p>Réserver un flash</p>
          </button>

          <div className="w-[1px] h-10 bg-white/20" />

          <button
            className="flex-1 flex flex-col items-center gap-4"
            onClick={() => {
              onClose();
              onProjet(); // 🔹 Aller créer un projet
            }}
          >
            <img src={crayonIcon} alt="" />
            <p>Créer mon projet</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContacterModalForTatoo;
