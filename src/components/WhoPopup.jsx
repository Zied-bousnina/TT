import { useEffect, useRef } from 'react';
import searchIcon from '../assets/icons/white_search_icon.svg';
import rightArrowButton from '../assets/icons/rightArrowButton.svg';

const WhoPopup = ({ inputValue, onInputChange, onSelectArtist, onClose, onClear }) => {
  const popupRef = useRef(null);
  const inputRef = useRef(null); // 🆕 ref pour l’input

  // Fermer le popup si clic en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // 🆕 FOCUS AUTOMATIQUE À L'OUVERTURE
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleConfirm = () => {
    if (inputValue.trim()) {
      onSelectArtist(inputValue.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (inputValue.trim()) {
        onSelectArtist(inputValue.trim());
      } else {
        onClear();
      }
    }
  };

  return (
    <div
      ref={popupRef}
      className="absolute left-0 top-full mt-3 w-80 bg-[#0A0A0A] text-white p-4 rounded-2xl z-50 px-8"
    >
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 font-bold text-sm">
          <img src={searchIcon} alt="icon" className="w-4 h-4" />
          Qui ?
        </div>
        <button className="text-sm underline" onClick={onClear}>
          Effacer
        </button>
      </div>

      <div className="flex items-center bg-grey30 rounded-2xl px-1 py-1">
        <input
          ref={inputRef} // 🆕 ref ici
          type="text"
          placeholder="Entrez votre artiste..."
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-transparent text-sm text-grey70 placeholder-grey70 outline-none flex-1 p-1 px-6"
        />
        <button
          onClick={handleConfirm}
          className="ml-2 bg-black rounded-full w-9 h-9 flex items-center justify-center hover:scale-110 transition"
        >
          <img src={rightArrowButton} alt=">" />
        </button>
      </div>
    </div>
  );
};

export default WhoPopup;
