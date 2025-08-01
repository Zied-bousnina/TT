import React, { useEffect, useRef, useState } from 'react';

const OtpInput = ({
  length = 4,
  onChange,
  onSubmit,
  onErrorSetter,
  onResend,
}) => {
  const inputsRef = useRef([]);
  const [otpValues, setOtpValues] = useState(Array(length).fill(''));
  const [counter, setCounter] = useState(0);
  const [error, setError] = useState(null);
  const isCounting = counter > 0;

  // Pour parent
  useEffect(() => {
    if (onErrorSetter) {
      onErrorSetter(() => (message) => {
        setError(message);
      });
    }
  }, [onErrorSetter]);

  // Vérifie si tous les champs sont remplis
  const isOtpComplete = otpValues.every((val) => val.length === 1);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 1);
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    if (onChange) onChange(newOtp.join(''));

    if (value && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }

    setError(null);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleResendClick = () => {
    if (!isCounting) {
      setCounter(30);
      if (typeof onResend === 'function') {
        onResend();
      }
    }
  };

  const handleValidate = () => {
    const code = otpValues.join('');
    if (code.length !== length) {
      setError('Le code est incomplet.');
    } else {
      setError(null);
      if (onSubmit) {
        onSubmit(code);
      }
    }
  };

  useEffect(() => {
    if (counter === 0) return;
    const interval = setInterval(() => {
      setCounter((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [counter]);

  useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && isOtpComplete) {
      handleValidate();
    }
  };

  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, [isOtpComplete, otpValues]);

  return (
    <div className="flex flex-col gap-3 items-center w-full">
      <div className="flex gap-[0.62rem] justify-center w-full">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            maxLength={1}
            className="w-full aspect-square text-white text-center h-14 text-xl font-medium bg-[#242424] rounded-xl outline-none"
            ref={(el) => (inputsRef.current[i] = el)}
            value={otpValues[i]}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          />
        ))}
      </div>

      <p className="text-[#F2F2F2] font-inter text-[0.75rem] leading-none">
        <button
          className={`font-semibold underline ${
            isCounting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          }`}
          onClick={handleResendClick}
          disabled={isCounting}
        >
          Renvoyer le code
        </button>
        {isCounting && <span className="font-normal ml-1">({counter}s)</span>}
      </p>

      <p className="text-[#F00] font-inter text-[0.75rem] font-normal leading-none">
        {error && error}
      </p>

      <button
        onClick={handleValidate}
        disabled={!isOtpComplete}
        className={`flex px-6 py-3 justify-center items-center gap-[0.375rem] self-stretch rounded-[1.875rem] font-inter text-[1rem] font-medium leading-none transition-all
          ${isOtpComplete
            ? 'bg-white text-[#272727] cursor-pointer'
            : 'bg-[#B0B0B0] text-[#272727] opacity-60 cursor-not-allowed'}`}
      >
        Valider
      </button>
    </div>
  );
};

export default OtpInput;
