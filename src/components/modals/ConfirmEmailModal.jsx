import { useRef, useState } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import emailImage from '../../assets/icons/emailImage.png';
import ModalSpinner from '../common/ModalSpinner';
import OtpInput from '../forms/OtpInput';
import { verifyOtp, sendOtp } from '../../api/services/AuthApi';
import { useAuth } from '../../contexts/AuthContext';
import { createProject } from '../../api/services/ProjectApi';
import { useNavigate } from 'react-router-dom';

const ConfirmEmailModal = ({
  setShowConfirm,
  emailUserToConfirm,
  whereAmI,
  setPaiementModal,
  setAuthModal,
  personalProjectData,
  id,
}) => {
  const modalRef = useRef();
  const [setOtpError, setSetOtpError] = useState(() => () => {});
  const [isVerifying, setIsVerifying] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const navigate = useNavigate();
  const { setUserData } = useAuth();

  const handleOtpSubmit = async (otpCode) => {
    setIsVerifying(true);
    const result = await verifyOtp({
      email: emailUserToConfirm,
      otp: otpCode,
    });

    setIsVerifying(false);

    if (result.success) {
      const { user, token } = result;

      setUserData({
        id: user._id,
        prenom: user.prenom,
        email: user.email,
        token,
      });

      if (whereAmI === 'PersoProjectModal') {
        try {
          const payload = {
            token,
            images: personalProjectData.referenceImages,
            description: personalProjectData.idea,
            taille: personalProjectData.size,
            emplacement: personalProjectData.placement,
            budget: personalProjectData.budget,
            status: 'en attente',
            artiste_id: id,
          };

          const res = await createProject(payload);

          if (res.success) {
            const projectId = res.data.project._id;
            console.log('✅ Projet créé avec succès :', res.data);
            navigate(`/projects?success=true&id=${projectId}`);
          } else {
            console.error('❌ Erreur serveur :', res.message || res.detail);
          }
        } catch (error) {
          console.error('❌ Erreur inattendue lors de la création du projet :', error);
        }

        setAuthModal(false);
        navigate('/projects?success=true');
      } else if (whereAmI === 'flash') {
        setAuthModal(false);
        setPaiementModal(true);
      }

      setShowConfirm(false);
    } else {
      console.error('❌ Erreur de vérification OTP :', result.message);
      if (setOtpError) {
        setOtpError(result.message);
      }
    }
  };

  const handleResendOtp = async () => {
    setResendMessage('');
    await sendOtp({ email: emailUserToConfirm });
  };

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setShowConfirm(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="bg-black text-white rounded-2xl p-8 w-[30rem] shadow-lg relative overflow-hidden flex flex-col justify-center items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {isVerifying && <ModalSpinner />}

        <div className="flex flex-row justify-between w-full items-start pb-[1.31rem]">
          <div />
          <img
            src={emailImage}
            alt="email"
            className="w-[9.375rem] h-[9.375rem]"
          />
          <button
            onClick={() => setShowConfirm(false)}
            className="text-white p-2 rounded-full hover:bg-white/10 transition z-10"
          >
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        <div className="flex flex-col gap-8 w-full items-center">
          <p className="text-[#F2F2F2] text-center font-inter text-[1.5rem] font-semibold leading-none">
            Presque terminé !
          </p>
          <p className="text-[#F2F2F2] text-center font-inter text-[1rem] font-normal leading-none">
            Entre le code reçu à{' '}
            <span className="font-semibold">{emailUserToConfirm}</span> pour
            valider ton compte.
          </p>

          <OtpInput
            onSubmit={handleOtpSubmit}
            onErrorSetter={setSetOtpError}
            onResend={handleResendOtp}
            isLoading={isVerifying}
          />

          {resendMessage && (
            <p className="text-sm text-center text-gray-400 mt-2">
              {resendMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConfirmEmailModal;
