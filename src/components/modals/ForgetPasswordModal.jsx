import { useRef, useState } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import backIcon from '../../assets/icons/back_arrow_icon.svg';
import ForgetPasswordForm from '../forms/ForgetPasswordForm';
import { forgotPassword } from '../../api/services/AuthApi';
import ModalSpinner from '../common/ModalSpinner'; // ✅ adapte le chemin si nécessaire

const ForgetPasswordModal = ({
  setShowForgetPassword,
  setShowLogin,
  setShowOtpForgetPassword,
  setEmailUserToChangePassword,
}) => {
  const modalRef = useRef(null); // ✅ ref pour la modal
  const [isLoading, setIsLoading] = useState(false);
  const [setFieldError, setSetFieldError] = useState(() => () => {}); // ✅ init

  const handleSubmitEmail = async (email) => {
    setIsLoading(true);
    const response = await forgotPassword({ email });
    setIsLoading(false);

    if (response.success) {
      setEmailUserToChangePassword(response.user.email);
      setShowOtpForgetPassword(true);
      setShowForgetPassword(false);
    } else {
      console.warn('❌ Erreur:', response.message);

      if (setFieldError) {
        setFieldError({ field: 'email', message: response.message });
      }
    }
  };

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setShowForgetPassword(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="bg-black text-white rounded-2xl p-8 w-[35.5rem] shadow-lg relative overflow-hidden flex flex-col justify-center items-center"
        onClick={(e) => e.stopPropagation()} // ❌ Empêche de fermer si on clique dans la modal
      >
        {isLoading && <ModalSpinner />}

        <div className="flex flex-row justify-between w-full items-start pb-[1.31rem]">
          <button
            onClick={() => {
              setShowForgetPassword(false);
              setShowLogin(true);
            }}
            className="text-white pb-8 rounded-full"
          >
            <img src={backIcon} alt="Retour" />
          </button>

          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-none">
            Mot de passe oublié
          </p>

          <button
            onClick={() => setShowForgetPassword(false)}
            className="text-white p-2 rounded-full hover:bg-white/10 transition z-10"
          >
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        <p className="text-[#F2F2F2] text-center font-inter text-[1rem] font-normal leading-none self-stretch mb-6">
          Entre ton adresse e-mail pour recevoir un code de réinitialisation.
        </p>

        <ForgetPasswordForm
          onSubmit={handleSubmitEmail}
          onFieldErrorSetter={setSetFieldError}
        />
      </div>
    </div>
  );
};

export default ForgetPasswordModal;
