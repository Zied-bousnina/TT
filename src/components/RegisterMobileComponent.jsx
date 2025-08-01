import { useEffect, useState } from 'react';
import logo from '../assets/images/logo-placeholder.svg';
import googleLogo from '../assets/icons/logo_google_icon.svg';
import appleLogo from '../assets/icons/logo_apple_icon.svg';
import eyeOpen from '../assets/icons/show_password_icon.svg';
import eyeClosed from '../assets/icons/hide_password_icon.svg';
import confirmEmailImage from '../assets/images/confirm_email.svg'; // 🔁 Remplace si besoin

const RegisterMobileComponent = ({ setMode }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [registrationCompleted, setRegistrationCompleted] = useState(false);

  useEffect(() => {
    if (error) {
      const timeout = setTimeout(() => {
        setError(null);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (prenom.trim().length === 0) {
      setError({ field: 'prenom', message: 'Le prénom est requis.' });
    } else if (!email.includes('@')) {
      setError({ field: 'email', message: 'Adresse e-mail invalide.' });
    } else if (password.length < 6) {
      setError({ field: 'password', message: 'Mot de passe trop court.' });
    } else {
      setError(null);
      setRegistrationCompleted(true); // ✅ changement de contenu ici
      console.log('Inscription validée');
    }
  };

  return (
    <div className="max-w-sm mx-auto text-center">
      {registrationCompleted ? (
        <div className="text-white p-4">
          <h2 className="text-lg font-semibold mb-4">Presque terminé !</h2>
          <img
            src={confirmEmailImage}
            alt="Confirmation"
            className="w-24 h-24 mx-auto mb-6"
          />
          <p className="mb-2">
            On vient de t’envoyer un e-mail de confirmation.
            <br />
            Clique sur le lien pour activer ton compte.
          </p>
          <p className="text-xs mt-4">
            Tu ne le vois pas ?<br />
            Regarde dans les spams ou{' '}
            <span className="underline cursor-pointer">clique ici</span> pour le
            renvoyer.
          </p>
          <button
            onClick={() => setMode('login')}
            className="mt-44 bg-white text-black w-full py-3 rounded-full font-semibold"
          >
            Se connecter
          </button>
        </div>
      ) : (
        <>
          <h2 className="text-lg font-semibold mb-6">
            Bienvenu sur Placeholder
          </h2>

          <form className="flex flex-col gap-3 text-sm" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                placeholder="Prénom"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className={`p-3 rounded-xl placeholder-grey30 text-grey30 outline-none w-full ${
                  error?.field === 'prenom' ? 'border-2 border-red-500' : ''
                } bg-grey85`}
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Adresse e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`p-3 rounded-xl placeholder-grey30 text-grey30 outline-none w-full ${
                  error?.field === 'email' ? 'border-2 border-red-500' : ''
                } bg-grey85`}
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full p-3 rounded-xl placeholder-grey30 text-sm ${
                  error?.field === 'password' ? 'border-2 border-red-500' : ''
                } bg-grey85`}
              />
              <img
                src={showPassword ? eyeClosed : eyeOpen}
                alt={
                  showPassword
                    ? 'Masquer le mot de passe'
                    : 'Afficher le mot de passe'
                }
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer w-5 h-5"
              />
            </div>

            <p className="text-sm text-red-500 h-4">{error?.message}</p>

            <button
              type="submit"
              className="bg-grey30 text-grey85 rounded-full py-4 font-semibold mt-2"
            >
              Créer un compte
            </button>

            <div className="my-4 border-t border-[#f2f2f2] relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 bg-black text-xs text-[#f2f2f2]">
                ou
              </span>
            </div>

            <button className="bg-grey85 text-white py-4 rounded-full flex justify-center items-center gap-2 font-medium">
              <img src={googleLogo} alt="Google" className="w-5" />
              S’inscrire avec Google
            </button>

            <button className="bg-grey85 text-white py-4 rounded-full flex justify-center items-center gap-2 font-medium">
              <img src={appleLogo} alt="Apple" className="w-5" />
              S’inscrire avec Apple
            </button>

            <p className="text-xs text-white mt-6">Tu as déjà un compte ?</p>
            <button
              type="button"
              className="bg-grey85 text-white py-4 rounded-full font-medium mt-1"
              onClick={() => setMode('login')}
            >
              Se connecter
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default RegisterMobileComponent;
