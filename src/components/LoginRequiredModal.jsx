import React, { useState } from 'react';
import closeIcon from '../assets/icons/Icon_close.svg';
import googleIcon from '../assets/icons/logo_google_icon.svg';
import appleIcon from '../assets/icons/logo_apple_icon.svg';
import emailIcon from '../assets/icons/emailIcon.svg';
import backIcon from '../assets/icons/back_arrow_icon.svg';
import LoginForm from './forms/LoginForm';
import RegisterForm from './forms/RegisterForm';
import { useAuth } from '../contexts/AuthContext';
import { signinUser } from '../api/services/AuthApi'; // ✅ importe ici
import ModalSpinner from './common/ModalSpinner';
import { createProject } from '../api/services/ProjectApi';

import { signupUser } from '../api/services/AuthApi.js';
import { useNavigate } from 'react-router-dom';

const LoginRequiredModal = ({
  onClose,
  personalProjectData,
  setEmailUserToConfirm,
  setShowConfirm,
  whereAmI,
  setAuthModal,
  setPaiementModal,
  id,
  loginRequireText,
  postLoginAction, // 👈 nouveau
}) => {
  const [mode, setMode] = useState('buttons');

  const [isLoading, setIsLoading] = useState(false);
  const [setFormError, setSetFormError] = useState(() => () => {});

  const { setUserData } = useAuth(); // ✅ pour stocker le user dans le contexte

  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    const popup = window.open(
      'https://easink.onrender.com/auth/google/login',
      '_blank',
      'width=500,height=600'
    );

    console.log('👂 En attente du message de la popup...');
    const handleMessage = async (event) => {
      if (event.origin !== 'https://easink.onrender.com') {
        console.warn('⛔ Origine non autorisée :', event.origin);
        return;
      }

      console.log('📬 Message reçu de la popup :', event.data);
      const { user, token } = event.data;

      if (user && token) {
        setUserData({
          id: user._id,
          prenom: user.prenom,
          email: user.email,
          token,
        });

        if (typeof postLoginAction === 'function') {
          postLoginAction(); // 👈 exécute l’action en attente
          setAuthModal(false); // ✅ referme la modal après action
        }
        if (whereAmI === 'PersoProjectModal') {
          try {
            const payload = {
              token: token,
              images: personalProjectData.referenceImages,
              description: personalProjectData.idea,
              taille: personalProjectData.size,
              emplacement: personalProjectData.placement,
              budget: personalProjectData.budget,
              status: 'en attente',
              artiste_id: user.id,
            };

            const res = await createProject(payload);

            if (res.success) {
              const projectId = res.data.project._id;
              console.log('✅ Projet créé avec succès :', res.data);

              // Redirige vers l’URL avec ID en paramètre
              navigate(`/projects?success=true&id=${projectId}`);
            } else {
              console.error('❌ Erreur serveur :', res.message || res.detail);
            }
          } catch (error) {
            console.error(
              '❌ Erreur inattendue lors de la création du projet :',
              error
            );
          }
        } else if (whereAmI === 'flash') {
          setAuthModal(false);
          setPaiementModal(true);
        }
      } else {
        setError('❌ Échec de la connexion avec Google');
      }

      window.removeEventListener('message', handleMessage);
    };

    window.addEventListener('message', handleMessage);
  };

  const handleAppleLogin = () => {
    console.log('Apple login');
  };

  const renderHeaderLeft = () => {
    if (mode === 'email') {
      return (
        <button onClick={() => setMode('buttons')}>
          <img src={backIcon} alt="Retour" />
        </button>
      );
    } else if (mode === 'register') {
      return (
        <button onClick={() => setMode('email')}>
          <img src={backIcon} alt="Retour" />
        </button>
      );
    }
    return <div className="w-6" />;
  };

  const handleLoginSubmit = async ({ email, password }) => {
    console.log('🟢 Payload reçu dans LoginModal:', { email, password });

    setIsLoading(true);

    const result = await signinUser({ email, password });

    if (result.success) {
      console.log('✅ :', result);
      if (result.verified_email == false) {
        setEmailUserToConfirm(result.user.email);
        setShowConfirm(true);
      } else {
        console.log('✅ Utilisateur connecté !');
        // ✅ stocke les infos dans le contexte
        setUserData({
          id: result.user?._id,
          prenom: result.user?.prenom,
          email: result.email,
          token: result.token,
        });

        if (typeof postLoginAction === 'function') {
          postLoginAction(); // 👈 exécute l’action en attente
          setAuthModal(false); // ✅ referme la modal après action
        }
        if (whereAmI === 'PersoProjectModal') {
          try {
            const payload = {
              token: result.token,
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

              // Redirige vers l’URL avec ID en paramètre
              navigate(`/projects?success=true&id=${projectId}`);
            } else {
              console.error('❌ Erreur serveur :', res.message || res.detail);
            }
          } catch (error) {
            console.error(
              '❌ Erreur inattendue lors de la création du projet :',
              error
            );
          }
        } else if (whereAmI === 'flash') {
          setAuthModal(false);
          setPaiementModal(true);
        }
        //onClose();
      }
    } else {
      console.error('❌ Erreur de connexion :', result.message);
      // tu peux afficher un message d’erreur visuel ici
    }

    setIsLoading(false);
  };

  // 🧠 Fonction à part pour gérer les erreurs par champ
  const handleFieldError = ({ field, message }) => {
    if (setFormError) {
      setFormError({ field, message });
    }

    if (field === 'general') {
      alert(message); // tu peux afficher un toast ici à la place
    }
  };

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
      } else {
        if (result.status === 409) {
          handleFieldError({ field: 'email', message: result.message });
        } else if (result.status === 411) {
          handleFieldError({ field: 'password', message: result.message });
        } else if (result.status === 422) {
          handleFieldError({ field: 'firstName', message: result.message });
        } else {
          handleFieldError({ field: 'general', message: result.message });
        }
      }
    } catch (error) {
      console.error('❌ Erreur inattendue :', error);
      handleFieldError({ field: 'general', message: 'Erreur inattendue.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[1.5px]">
      <div className="bg-[#000000] text-white rounded-[1.25rem] pt-8 pb-10 w-[35.5rem] shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)] relative">
        {/* Header */}
        <div className="flex items-center justify-between w-full px-[1.19rem] mb-6">
          {renderHeaderLeft()}
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-normal text-center w-full">
            {mode === 'buttons'
              ? 'Connexion'
              : mode === 'register'
                ? 'Inscription'
                : 'Connexion'}
          </p>
          <button onClick={onClose} className="absolute right-6">
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        {/* Mode: boutons sociaux */}
        {mode === 'buttons' && (
          <>
            <p className="text-white text-center font-inter text-[1rem] font-normal leading-normal mb-6 mx-8">
              {loginRequireText === false
                ? 'Tu dois être connecté(e) pour ajouter un favori.'
                : 'Tu dois être connecté(e) pour envoyer ta demande.'}
            </p>

            <div className="flex flex-col justify-center gap-4 mx-8">
              <button
                onClick={handleGoogleLogin}
                className="bg-[#1A1A1A] py-3 px-6 rounded-full flex items-center justify-center gap-[0.375rem]"
              >
                <img src={googleIcon} alt="Google" className="w-5 h-5" />
                <span className="text-[#F2F2F2] font-inter text-[1rem] font-medium leading-normal">
                  Continuer avec Google
                </span>
              </button>
              <button
                onClick={handleAppleLogin}
                className="bg-[#1A1A1A] py-3 px-6 rounded-full flex items-center justify-center gap-[0.375rem]"
              >
                <img src={appleIcon} alt="Apple" className="w-5 h-5" />
                <span className="text-[#F2F2F2] font-inter text-[1rem] font-medium leading-normal">
                  Continuer avec Apple
                </span>
              </button>
              <button
                onClick={() => setMode('email')}
                className="bg-[#1A1A1A] py-3 px-6 rounded-full flex items-center justify-center gap-[0.375rem]"
              >
                <img src={emailIcon} alt="E-mail" className="w-5 h-5" />
                <span className="text-[#F2F2F2] font-inter text-[1rem] font-medium leading-normal">
                  Continuer avec e-mail
                </span>
              </button>
            </div>
          </>
        )}

        {mode === 'email' && (
          <div className="px-8">
            {isLoading && <ModalSpinner />}
            <LoginForm onSubmitLogin={handleLoginSubmit} />

            <p className="text-[#F2F2F2] text-center font-inter text-[0.75rem] font-normal w-full mb-3">
              Tu n’as pas encore de compte ?
            </p>

            <button
              className="w-full text-white bg-[#1A1A1A] px-6 py-3 rounded-full"
              onClick={() => setMode('register')}
            >
              Créer un compte
            </button>
          </div>
        )}

        {mode === 'register' && (
          <div className="px-8">
            {isLoading && <ModalSpinner />}
            <RegisterForm
              onSubmitRegister={handleRegisterSubmit}
              onFieldErrorSetter={setSetFormError}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginRequiredModal;
