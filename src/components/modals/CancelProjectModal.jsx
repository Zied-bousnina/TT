import React, { useRef, useState } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import { updateProject } from '../../api/services/ProjectApi';
import { useAuth } from '../../contexts/AuthContext';

const CancelProjectModal = ({ onClose, projectId, onSuccess }) => {  console.log(projectId);
  
  const modalRef = useRef();
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useAuth();

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const handleConfirmCancel = async () => {
    setIsLoading(true);
    const response = await updateProject({
      projectId,
      token : user.token,
      fields: { status: 'annulé' },
    });

    setIsLoading(false);

    if (response.success) {
      console.log('✅ Projet annulé avec succès');
      onSuccess?.(); // callback si tu veux rafraîchir l’état du projet
      onClose();
    } else {
      alert('❌ Erreur lors de l’annulation');
      console.error(response.message);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center"
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="rounded-[1.25rem] bg-black shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)] py-4 w-[25.75rem] mx-4 text-white flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-row justify-between items-center px-6 mb-4">
          <div />
          <p className="text-white text-center font-inter text-[1rem] font-semibold leading-normal">
            Annuler la demande ?
          </p>
          <div
            className="w-[2.375rem] h-[2.375rem] flex items-center justify-center cursor-pointer"
            onClick={onClose}
          >
            <img src={closeIcon} className="w-3 h-3" alt="Fermer" />
          </div>
        </div>

        <div className="flex flex-col gap-10 items-center">
          <div className="w-full h-px bg-[#303030]" />
          <div className="w-[19.4375rem]">
            <p className="text-[#F2F2F2] text-center font-inter text-[1rem] font-normal leading-normal mx-auto">
              Tu es sur le point d’annuler ta demande. <br />
              <br />
              Tu pourras toujours en envoyer une nouvelle plus tard.
            </p>
          </div>
          <div className="w-full h-px bg-[#303030]" />
        </div>

        <div className="flex flex-row justify-between mt-4 mx-6">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-full text-[#F2F2F2] font-inter text-[1rem] font-medium leading-normal"
          >
            Revenir
          </button>

          <button
            onClick={handleConfirmCancel}
            disabled={isLoading}
            className="px-4 py-2 bg-[#F2F2F2] rounded-full text-[1rem] font-medium text-black font-inter leading-normal disabled:opacity-50"
          >
            {isLoading ? 'Annulation...' : 'Annuler la demande'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelProjectModal;
