import { useEffect, useRef, useState } from 'react';
import locationIcon from '../assets/icons/location_icon.svg';
import rightArrowButton from '../assets/icons/rightArrowButton.svg';

const LocationPopup = ({ onSelectCity, onClose }) => {
  const [cityInput, setCityInput] = useState('');
  const popupRef = useRef(null);
  const inputRef = useRef(null);
  const isParisSelected =
    cityInput.trim().toLowerCase() === 'paris' || cityInput.trim() === '';

  const handleConfirm = () => {
    const city = cityInput.trim() || 'Paris';
    onSelectCity(city);
    // Pas de fermeture automatique ici
  };

  const handleSelectParis = () => {
    setCityInput('Paris');
    onSelectCity('Paris');
    // Pas de fermeture automatique ici
  };

  // ✅ Fermer uniquement si clic strictement en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        event.stopPropagation(); // 🔒 Empêche l'effet de clic parent
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={popupRef}
      className="absolute left-0 top-full mt-3 w-80 bg-[#0A0A0A] text-white p-4 rounded-2xl z-50 px-8"
    >
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <img src={locationIcon} alt="icon" className="w-4 h-4" />
          Où ?
        </div>
        <button
          className="text-sm underline"
          onClick={() => {
            setCityInput('');
            onSelectCity(''); // ou null, selon ta logique dans FiltersContext
            onClose(); // ✅ ferme la popup après
          }}
        >
          Effacer
        </button>
      </div>

      <button
        onClick={handleSelectParis}
        className={`px-6 py-3 mb-3 font-medium text-sm rounded-[1.875rem] transition-all ${
          isParisSelected
            ? 'border-[2px] border-[#F2F2F2] bg-[rgba(68,68,68,0.5)] text-white'
            : 'border border-[#B0B0B0] bg-transparent text-white'
        }`}
      >
        Paris
      </button>

      <p className="text-xs text-gray-300 mb-3">
        Faites-nous savoir si vous aimeriez voir PlaceHolder dans votre ville 🙂
      </p>

      <div className="flex items-center bg-grey30 rounded-2xl px-1 py-1">
        <input
          ref={inputRef}
          autoFocus
          type="text"
          placeholder="Entrez votre ville ..."
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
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

export default LocationPopup;
