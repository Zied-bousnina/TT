import { useRef } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import passwordChangedIcon from '../../assets/icons/password_cangedIcon.svg';

const PasswordChangedModal = ({ setPasswordChangedModal, setShowLogin }) => {
  const modalRef = useRef();

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setPasswordChangedModal(false);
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
        <div className="flex flex-row justify-between w-full items-center pb-8">
          <div />

          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-none">
            C’est enregistré
          </p>

          <button
            onClick={() => setPasswordChangedModal(false)}
            className="text-white p-2 rounded-full hover:bg-white/10 transition z-10"
          >
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        <div className="flex flex-col justify-center w-full gap-8 items-center">
          <img src={passwordChangedIcon} alt="" className="w-9" />
          <p className="self-stretch text-[#F2F2F2] text-center font-inter text-[1rem] font-normal leading-normal">
            Ton mot de passe a bien été modifié. Tu peux maintenant te connecter.
          </p>

          <button
            onClick={() => {
              setShowLogin(true);
              setPasswordChangedModal(false);
            }}
            className="flex h-12 px-6 py-3 justify-center items-center gap-[0.375rem] self-stretch
             rounded-[1.875rem] bg-[#F2F2F2] text-black font-inter text-[1rem] font-medium leading-normal"
          >
            Se Connecter
          </button>
        </div>
      </div>
    </div>
  );
};

export default PasswordChangedModal;
