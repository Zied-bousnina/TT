import { useState, useRef } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import NewPasswordForm from '../forms/NewPasswordForm';
import { setPassword } from '../../api/services/AuthApi';
import ModalSpinner from '../common/ModalSpinner';

const NewPasswordModal = ({
  setShowNewPasswordModal,
  setPasswordChangedModal,
  tokenWithWichChangePassword,
  userIdWithWichChangePassword
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const modalRef = useRef();

  const handleNewPassword = async (newPassword) => {
    setIsLoading(true);
    console.log('🔐 Nouveau mot de passe soumis :', newPassword);

    const response = await setPassword({
      userId: userIdWithWichChangePassword,
      newPassword,
      token: tokenWithWichChangePassword,
    });

    setIsLoading(false);

    if (response.success) {
      console.log('✅ Mot de passe changé avec succès :', response.message);
      setShowNewPasswordModal(false);
      setPasswordChangedModal(true);
    } else {
      console.warn('❌ Erreur lors du changement de mot de passe :', response.message);
    }
  };

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setShowNewPasswordModal(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="bg-black text-white rounded-2xl p-8 w-[35.5rem] shadow-lg relative overflow-hidden flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && <ModalSpinner />}

        <div className="flex flex-row justify-between w-full items-center pb-8">
          <div />
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-none">
            Nouveau mot de passe
          </p>
          <button
            onClick={() => setShowNewPasswordModal(false)}
            className="text-white p-2 rounded-full hover:bg-white/10 transition z-10"
          >
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        <p className="text-[#F2F2F2] text-center font-inter text-[1rem] font-normal leading-normal self-stretch mb-8">
          Choisis un nouveau mot de passe sécurisé.
        </p>

        <NewPasswordForm onSubmit={handleNewPassword} />
      </div>
    </div>
  );
};

export default NewPasswordModal;
