import React, { useState, useEffect } from 'react';
import eyeOpen from '../../assets/icons/show_password_icon.svg';
import eyeClosed from '../../assets/icons/hide_password_icon.svg';

const LoginForm = ({ onSubmitLogin, onFieldErrorSetter }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  // Permet à LoginModal de contrôler les erreurs ici
  useEffect(() => {
    if (onFieldErrorSetter) {
      onFieldErrorSetter(() => setError); // donne à LoginModal le droit de setError
    }
  }, [onFieldErrorSetter]);

  const handleLogin = (email, password) => {
    if (onSubmitLogin) {
      onSubmitLogin({ email, password });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes('@')) {
      setError({ field: 'email', message: 'Adresse e-mail invalide.' });
      return;
    }

    if (password.length < 6) {
      setError({ field: 'password', message: 'Mot de passedoit avoir minimum 6 charactéres .' });
      return;
    }

    setError(null);
    handleLogin(email, password);
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <input
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error?.field === 'email') setError(null);
          }}
          className={`w-full px-[1.12rem] rounded-[0.9375rem] placeholder:text-[#B0B0B0] items-center h-[3.5rem] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal text-sm ${
            error?.field === 'email' ? 'border-2 border-red-500' : ''
          } bg-[#242424]`}
        />
      </div>

      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error?.field === 'password' || error?.field === 'global') setError(null);
          }}
          className={`w-full px-[1.12rem] rounded-[0.9375rem] placeholder:text-[#B0B0B0] items-center h-[3.5rem] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal text-sm ${
            error?.field === 'password' || error?.field === 'global' ? 'border-2 border-red-500' : ''
          } bg-[#242424]`}
        />
        <img
          src={showPassword ? eyeClosed : eyeOpen}
          alt="toggle"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer w-5 h-5"
        />
      </div>

      <p className="text-sm text-red-500 my-1 h-[0.875rem]">
        {error && error.message}
      </p>

      <button
        type="submit"
        className={`rounded-full px-6 py-3 font-inter text-[1rem] font-medium mb-6 transition-colors
          ${email && password ? 'bg-[#F2F2F2] text-[#272727]' : 'bg-[#888888] text-[#272727]'}
        `}
      >
        Se connecter
      </button>
    </form>
  );
};

export default LoginForm;
