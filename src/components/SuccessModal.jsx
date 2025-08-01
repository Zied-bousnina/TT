import React from 'react';
import closeIcon from '../assets/icons/Icon_close.svg'; // adapte le chemin à ton projet
import tattooThumb from '../assets/images/thumb_tattoo.png';

const SuccessModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-black text-white rounded-[1.25rem] w-[20rem] px-6 py-8 relative text-center shadow-[0px_0px_24px_rgba(242,242,242,0.05)] flex flex-col gap-6">
        <div className="flex flex-row justify-between items-center ">
          <div></div>
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-normal">
            Bien reçu !
          </p>

          <button onClick={onClose} className="">
            <img src={closeIcon} alt="Fermer" className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Titre */}

        <img
          src={tattooThumb}
          alt="thumb"
          className="w-[7.5rem] h-[7.5rem] mx-auto "
        />

        {/* Texte */}
        <p className="text-[#F2F2F2] font-inter text-[1rem] font-normal leading-normal text-center">
          Je reviens vers toi au plus vite.
        </p>

        <p className="text-[#F2F2F2] font-inter text-[1rem] font-normal leading-normal text-center">
          Tu recevras une notification par mail dès que j’aurai répondu.
        </p>
      </div>
    </div>
  );
};

export default SuccessModal;
