import React, { useState, useEffect } from 'react';

const ForgetPasswordForm = ({ onSubmit, onFieldErrorSetter }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (onFieldErrorSetter) {
      onFieldErrorSetter(() => setError);
    }
  }, [onFieldErrorSetter]);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isEmailValid = validateEmail(email);

  const handleSubmit = () => {
    if (!email) {
      setError({ field: 'email', message: 'Ce champ est requis.' });
    } else if (!isEmailValid) {
      setError({ field: 'email', message: 'Adresse e-mail invalide.' });
    } else {
      setError(null);
      onSubmit?.(email);
    }
  };

  useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && isEmailValid) {
      handleSubmit();
    }
  };

  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, [isEmailValid, email]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <input
        type="email"
        placeholder="Adresse e-mail"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error?.field === 'email') setError(null);
        }}
        className={`w-full px-[1.12rem] rounded-[0.9375rem] h-[3.5rem] bg-[#242424] text-white placeholder:text-[#B0B0B0] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal text-sm outline-none ${
          error?.field === 'email' ? 'border-2 border-[#FF0000]' : ''
        }`}
      />

      <p className="text-[#F00] font-inter text-[0.75rem] font-normal leading-none">
        {error?.field === 'email' && error.message}
      </p>

      <button
        onClick={handleSubmit}
        disabled={!isEmailValid}
        className={`flex px-6 py-3 justify-center items-center gap-[0.375rem] self-stretch rounded-[1.875rem] font-inter text-[1rem] font-medium leading-none transition-all
          ${isEmailValid
            ? 'bg-white text-[#272727] cursor-pointer'
            : 'bg-[#B0B0B0] text-[#272727] cursor-not-allowed opacity-60'}`}
      >
        Envoyer le lien
      </button>
    </div>
  );
};

export default ForgetPasswordForm;
