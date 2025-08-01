import React, { useState, useEffect } from 'react';
import eyeOpen from '../../assets/icons/show_password_icon.svg';
import eyeClosed from '../../assets/icons/hide_password_icon.svg';

const RegisterForm = ({ onSubmitRegister, onFieldErrorSetter }) => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  // Permet à RegisterModal de contrôler l'erreur affichée dans ce formulaire
  useEffect(() => {
    if (onFieldErrorSetter) {
      onFieldErrorSetter(() => setError);
    }
  }, [onFieldErrorSetter]);

  const handleError = (field, message) => {
    setError({ field, message });
  };

  const validateForm = () => {
  if (!firstName.trim()) {
    handleError('firstName', 'Merci d’indiquer votre prénom.');
    return false;
  }
  if (!email.includes('@') || !email.includes('.')) {
    handleError('email', 'L’adresse e-mail semble incorrecte.');
    return false;
  }
  if (password.length < 6) {
    handleError('password', 'Le mot de passe doit contenir au moins 6 caractères.');
    return false;
  }
  return true;
};


  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm();
    if (!isValid) return;

    setError(null);
    onSubmitRegister({ firstName, email, password });
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <input
          placeholder="Prénom"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
            if (error?.field === 'firstName') setError(null);
          }}
          className={`w-full px-[1.12rem] rounded-[0.9375rem] h-[3.5rem] bg-[#242424] text-sm placeholder:text-[#B0B0B0] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal ${
            error?.field === 'firstName' ? 'border-2 border-red-500' : ''
          }`}
        />
      </div>

      <div>
        <input
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error?.field === 'email') setError(null);
          }}
          className={`w-full px-[1.12rem] rounded-[0.9375rem] h-[3.5rem] bg-[#242424] text-sm placeholder:text-[#B0B0B0] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal ${
            error?.field === 'email' ? 'border-2 border-red-500' : ''
          }`}
        />
      </div>

      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error?.field === 'password') setError(null);
          }}
          className={`w-full px-[1.12rem] rounded-[0.9375rem] h-[3.5rem] bg-[#242424] text-sm placeholder:text-[#B0B0B0] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal ${
            error?.field === 'password' ? 'border-2 border-red-500' : ''
          }`}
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
        disabled={!firstName || !email || !password}
        className={`rounded-full px-6 py-3 font-inter text-[1rem] font-medium mb-6 transition-colors
          ${email && password && firstName ? 'bg-[#F2F2F2] text-[#272727]' : 'bg-[#888888] text-[#272727]'}
        `}
      >
        Créer un compte
      </button>
    </form>
  );
};

export default RegisterForm;
