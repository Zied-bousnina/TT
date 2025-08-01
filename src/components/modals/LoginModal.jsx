import { useState, useRef } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import logoGoogle from '../../assets/icons/logo_google_icon.svg';
import logoApple from '../../assets/icons/logo_apple_icon.svg';
import LoginForm from '../forms/LoginForm';
import { useAuth } from '../../contexts/AuthContext';
import ModalSpinner from '../common/ModalSpinner';
import { signinUser } from '../../api/services/AuthApi';

const LoginModal = ({
  setShowLogin,
  setShowForgetPassword,
  setShowRegister,
  setEmailUserToConfirm,
  setShowConfirm,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [setFieldError, setSetFieldError] = useState(null);
  const { setUserData } = useAuth();

  const modalRef = useRef();

  const handleLoginSubmit = async ({ email, password }) => {
    setIsLoading(true);
    const result = await signinUser({ email, password });

    if (result.success) {
      if (result.verified_email === false) {
        setEmailUserToConfirm(result.email);
        setShowConfirm(true);
        setShowLogin(false);
      } else {
        setUserData({
          id: result.user?._id,
          prenom: result.user?.prenom,
          email: result.email,
          token: result.token,
        });
        setShowLogin(false);
      }
    } else {
      if (setFieldError) {
        const lowerMsg = result.message.toLowerCase();
        if (lowerMsg.includes('mot de passe')) {
          setFieldError({ field: 'password', message: result.message });
        } else if (lowerMsg.includes('utilisateur') || lowerMsg.includes('email')) {
          setFieldError({ field: 'email', message: result.message });
        } else {
          setFieldError({ field: 'global', message: result.message });
        }
      }
    }

    setIsLoading(false);
  };

  const handleGoogleLogin = () => {
    const popup = window.open(
      'https://easink.onrender.com/auth/google/login',
      '_blank',
      'width=500,height=600'
    );

    const handleMessage = (event) => {
      if (event.origin !== 'https://easink.onrender.com') return;

      const { user, token } = event.data;

      if (user && token) {
        setUserData({
          id: user._id,
          prenom: user.prenom,
          email: user.email,
          token,
        });
        setShowLogin(false);
      } else {
        if (setFieldError) {
          setFieldError({ field: 'global', message: 'Échec de la connexion avec Google' });
        }
      }

      window.removeEventListener('message', handleMessage);
    };

    window.addEventListener('message', handleMessage);
  };

  const handleBackgroundClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setShowLogin(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
      onClick={handleBackgroundClick}
    >
      <div
        ref={modalRef}
        className="bg-black backdrop-blur-[1.5px] text-white rounded-2xl p-8 w-[35.5rem] shadow-lg relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && <ModalSpinner />}

        <button
          onClick={() => setShowLogin(false)}
          className="absolute top-2 right-2 text-white p-2 rounded-full hover:bg-white/10 transition z-10"
          aria-label="Fermer"
        >
          <img src={closeIcon} alt="Fermer" />
        </button>

        <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold text-center mb-6 z-10">
          Heureux de vous revoir
        </p>

        <LoginForm
          onSubmitLogin={handleLoginSubmit}
          onFieldErrorSetter={setSetFieldError}
        />

        <p
          className="text-[#F2F2F2] font-inter text-[0.75rem] font-semibold underline text-center cursor-pointer"
          onClick={() => {
            setShowForgetPassword(true);
            setShowLogin(false);
          }}
        >
          Mot de passe oublié ?
        </p>

        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="h-[0.0625rem] w-full bg-[#F2F2F2]" />
          <span className="text-[#F2F2F2] font-inter text-[0.875rem]">ou</span>
          <span className="h-[0.0625rem] w-full bg-[#F2F2F2]" />
        </div>

        <div className="flex flex-col gap-4 mt-6">
          <button
            onClick={handleGoogleLogin}
            className="bg-[#1A1A1A] text-white py-3 rounded-full flex justify-center items-center gap-2 font-medium w-full"
          >
            <img src={logoGoogle} alt="Google" className="w-5" />
            Continuer avec Google
          </button>

          <button className="bg-[#1A1A1A] py-3 rounded-full flex justify-center items-center gap-2 font-medium text-white w-full">
            <img src={logoApple} alt="Apple" className="w-5" />
            Continuer avec Apple
          </button>
        </div>

        <p className="text-sm text-white text-center mt-4">
          Tu n’as pas encore de compte ?{' '}
          <button
            className="underline font-medium"
            onClick={() => {
              setShowRegister(true);
              setShowLogin(false);
            }}
          >
            S’inscrire
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
