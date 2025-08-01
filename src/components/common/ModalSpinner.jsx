// src/components/ModalSpinner.jsx
import React from 'react';

const ModalSpinner = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-50">
      <div className="bg-black/80 p-6 rounded-2xl shadow-[0_0_24px_0_rgba(242,242,242,0.05)]">
        <svg
          className="w-10 h-10 animate-spin"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="25"
            cy="25"
            r="20"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset="20"
          />
        </svg>
      </div>
    </div>
  );
};

export default ModalSpinner;
