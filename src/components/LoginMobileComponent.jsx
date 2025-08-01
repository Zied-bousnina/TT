import { useEffect, useState } from 'react';
import logo from '../assets/images/logo-placeholder.svg';
import googleLogo from '../assets/icons/logo_google_icon.svg';
import appleLogo from '../assets/icons/logo_apple_icon.svg';
import eyeOpen from '../assets/icons/show_password_icon.svg';
import eyeClosed from '../assets/icons/hide_password_icon.svg';

const LoginMobileComponent = ({ setMode }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null); // { field: 'email' | 'password', message: string }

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

    if (!email.includes('@')) {
      setError({ field: 'email', message: 'Adresse e-mail invalide.' });
    } else if (password.length < 6) {
      setError({ field: 'password', message: 'Mot de passe incorrect.' });
    } else {
      setError(null);
      // 🔐 Login logic here
      console.log('Connexion réussie');
    }
  };

  return (
    <div className="max-w-sm mx-auto text-center">
      <div className="mb-6">
        <img src={logo} alt="Logo" className="mx-auto w-10 h-10" />
      </div>

      <h2 className="text-lg font-semibold mb-6">Heureux de te revoir</h2>

      <form className="flex flex-col gap-3 text-sm" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`p-3 rounded-xl placeholder-grey30 text-grey30 outline-none w-full ${
            error?.field === 'email' ? 'border-2 border-red-500' : ''
          } bg-grey85`}
        />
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

        {/* 🔴 Affichage erreur */}
        <p className="text-sm text-red-500 h-4">{error?.message}</p>

        <button
          type="submit"
          className="bg-grey30 text-grey85 rounded-full py-4 font-semibold mt-2"
        >
          Se connecter
        </button>

        <p className="text-xs text-white underline mt-1 cursor-pointer">
          Mot de passe oublié ?
        </p>

        <div className="my-4 border-t border-[#f2f2f2] relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 bg-black text-xs text-[#f2f2f2]">
            ou
          </span>
        </div>

        <button className="bg-grey85 text-white py-4 rounded-full flex justify-center items-center gap-2 font-medium">
          <img src={googleLogo} alt="Google" className="w-5" />
          Continuer avec Google
        </button>

        <button className="bg-grey85 text-white py-4 rounded-full flex justify-center items-center gap-2 font-medium">
          <img src={appleLogo} alt="Apple" className="w-5" />
          Continuer avec Apple
        </button>

        <p className="text-xs text-white mt-6">Tu n’as pas de compte ?</p>
        <button
          type="button"
          className="bg-grey85 text-white py-4 rounded-full font-medium mt-1"
          onClick={() => setMode('register')} // ⚠️ typo ici : tu voulais sûrement écrire 'register'
        >
          Créer un compte
        </button>
      </form>
    </div>
  );
};

export default LoginMobileComponent;
