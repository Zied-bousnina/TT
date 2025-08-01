import { useEffect, useRef, useState } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import logoGoogle from '../../assets/icons/logo_google_icon.svg';
import logoApple from '../../assets/icons/logo_apple_icon.svg';
import RegisterForm from '../forms/RegisterForm';
import ModalSpinner from '../common/ModalSpinner';
import { signupUser } from '../../api/services/AuthApi.js';
import { useAuth } from '../../contexts/AuthContext.jsx';

const RegisterModal = ({
  setShowRegister,
  setShowLogin,
  setShowConfirm,
  setEmailUserToConfirm,
}) => {
  const backdropRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [setFieldError, setSetFieldError] = useState(() => () => {});
  const { setUserData } = useAuth();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (backdropRef.current && e.target === backdropRef.current) {
        setShowRegister(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowRegister]);

  const handleRegisterSubmit = async ({ firstName, email, password }) => {
    try {
      setIsLoading(true);

      const payload = {
        prenom: firstName,
        email,
        password,
        created_on: new Date().toISOString().split('T')[0],
        role: 'client',
      };

      const result = await signupUser(payload);

      if (result.success) {
        setEmailUserToConfirm(result.user.email);
        setShowConfirm(true);
        setShowRegister(false);
      } else {
        const lowerMsg = result.message.toLowerCase();

        if (setFieldError) {
          if (lowerMsg.includes('prénom')) {
            setFieldError({ field: 'firstName', message: result.message });
          } else if (lowerMsg.includes('mot de passe')) {
            setFieldError({ field: 'password', message: result.message });
          } else if (lowerMsg.includes('email')) {
            setFieldError({ field: 'email', message: result.message });
          } else {
            setFieldError({ field: 'global', message: result.message });
          }
        }
      }
    } catch (error) {
      console.error('❌ Erreur inattendue :', error);
      setFieldError({ field: 'global', message: 'Erreur inattendue.' });
    } finally {
      setIsLoading(false);
    }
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
        setShowRegister(false);
      } else {
        setFieldError({ field: 'global', message: 'Échec de la connexion avec Google' });
      }

      window.removeEventListener('message', handleMessage);
    };

    window.addEventListener('message', handleMessage);
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
    >
      <div className="bg-black backdrop-blur-[1.5px] text-white rounded-2xl p-8 w-[35.5rem] shadow-lg relative">
        {isLoading && <ModalSpinner />}

        <div className="flex flex-row w-full justify-between items-center mb-8">
          <div></div>
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold text-center leading-none">
            Bienvenue sur PlaceHolder
          </p>
          <button
            onClick={() => setShowRegister(false)}
            className="text-white rounded-full hover:bg-white/10 transition"
            aria-label="Fermer"
          >
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        <RegisterForm
          onSubmitRegister={handleRegisterSubmit}
          onFieldErrorSetter={setSetFieldError}
        />

        <div className="flex items-center justify-center gap-2 mt-6">
          <span className="h-[0.0625rem] w-full bg-[#F2F2F2]" />
          <span className="text-[#F2F2F2] font-inter text-[0.875rem]">ou</span>
          <span className="h-px w-full bg-white" />
        </div>

        <div className="flex flex-col gap-4 mt-6">
          <button
            className="bg-[#1A1A1A] text-white py-3 rounded-full flex justify-center items-center gap-2 font-medium w-full"
            onClick={handleGoogleLogin}
          >
            <img src={logoGoogle} alt="Google" className="w-5" />
            Continuer avec Google
          </button>

          <button className="bg-[#1A1A1A] py-3 rounded-full flex justify-center items-center gap-2 font-medium text-white w-full">
            <img src={logoApple} alt="Apple" className="w-5" />
            Continuer avec Apple
          </button>
        </div>

        <p className="text-sm text-white w-full text-center mt-4">
          Tu as déjà un compte ?{' '}
          <button
            type="button"
            onClick={() => {
              setShowLogin(true);
              setShowRegister(false);
            }}
            className="underline font-medium"
          >
            Se connecter
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterModal;
