import { useEffect, useRef, useState } from 'react';
import searchIcon from '../assets/icons/white_search_icon.svg';
import rightArrowButton from '../assets/icons/rightArrowButton.svg';

const WhatPopup = ({ onSelectWord, onClose }) => {
  const [whatInput, setWhatInput] = useState('');
  const popupRef = useRef(null);
  const inputRef = useRef(null);

  const handleConfirm = () => {
    if (whatInput.trim()) {
      onSelectWord(whatInput.trim());
      onClose();
    }
  };

  const handleClear = () => {
    setWhatInput('');
    onSelectWord('');
    onClose();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={popupRef}
      className="absolute left-0 top-full mt-3 w-80 bg-[#0A0A0A] text-white p-4 rounded-2xl z-50 shadow-lg px-8"
    >
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <img src={searchIcon} alt="icon" className="w-4 h-4" />
          Quoi ?
        </div>
        <button className="text-sm underline text-white" onClick={handleClear}>
          Effacer
        </button>
      </div>

      <div className="flex items-center bg-grey30 rounded-2xl px-1 py-1">
        <input
          ref={inputRef}
          autoFocus
          type="text"
          placeholder="Tigre, fleur, dragon ..."
          value={whatInput}
          onChange={(e) => setWhatInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleConfirm();
            }
          }}
          className="bg-transparent text-sm text-grey70 placeholder-grey70 outline-none flex-1 p-1 px-6"
        />

        <button
          onClick={handleConfirm}
          className="ml-2 bg-black text-black rounded-full w-9 h-9 flex items-center justify-center text-sm"
        >
          <img src={rightArrowButton} alt=">" />
        </button>
      </div>
    </div>
  );
};

export default WhatPopup;
