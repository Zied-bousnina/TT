import React, { useState, useEffect } from 'react';
import eyeOpen from '../../assets/icons/show_password_icon.svg';
import eyeClosed from '../../assets/icons/hide_password_icon.svg';

const NewPasswordForm = ({ onSubmit }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = () => {
    if (!password) {
      setError({ field: 'password', message: 'Ce champ est requis.' });
    } else if (password.length < 6) {
      setError({
        field: 'password',
        message: 'Le mot de passe doit contenir au moins 6 caractères.',
      });
    } else {
      setError(null);
      onSubmit?.(password);
    }
  };

  // ✅ Touche Entrée active
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        handleSubmit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [password]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Nouveau mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`w-full px-[1.12rem] rounded-[0.9375rem] placeholder:text-[#B0B0B0] items-center h-[3.5rem] placeholder:font-inter placeholder:text-[1rem] placeholder:font-normal text-sm outline-none ${
            error?.field === 'password' ? 'border-2 border-[#F00]' : ''
          } bg-[#242424] text-white`}
        />
        <img
          src={showPassword ? eyeClosed : eyeOpen}
          alt="toggle"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer w-5 h-5"
        />
      </div>

      <p className="text-[#F00] font-inter text-[0.75rem] font-normal leading-none">
        {error?.field === 'password' && error.message}
      </p>

      <button
        onClick={handleSubmit}
        className={`flex px-6 py-3 justify-center items-center gap-[0.375rem] self-stretch rounded-[1.875rem] font-inter text-[1rem] font-medium leading-none transition-all
          ${
            password
              ? 'bg-white text-[#272727] cursor-pointer'
              : 'bg-[#B0B0B0] text-[#272727] opacity-60 cursor-not-allowed'
          }`}
        disabled={!password}
      >
        Confirmer
      </button>
    </div>
  );
};

export default NewPasswordForm;
