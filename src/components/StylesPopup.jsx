import React, { useEffect, useRef } from 'react';
import stylesIcon from '../assets/icons/styles_icon.svg';

const stylesList = [
  'Fine Line',
  'Floral',
  'Black & Grey',
  'Lettrage',
  'Minimaliste',
  'Old School',
  'Réaliste',
  'Ornemental',
  'Tribal',
  'Dot',
  'Japonais',
];

const StylesPopup = ({ selectedStyles = [], setSelectedStyles, onClose }) => {
  const popupRef = useRef(null);

  // Fermer la popup en cliquant en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Sélection ou déselection d’un style
  const toggleStyle = (style) => {
    const isSelected = selectedStyles.includes(style);
    const newSelection = isSelected
      ? selectedStyles.filter((s) => s !== style)
      : [...selectedStyles, style];

    setSelectedStyles(newSelection);
  };


  // Vérifie si un style est sélectionné
  const isStyleSelected = (style) => {
    return selectedStyles.includes(style);
  };

  return (
    <div
      ref={popupRef}
      className="absolute left-0 top-full mt-3 w-[400px] bg-[#0A0A0A] backdrop-blur-sm text-white p-4 rounded-2xl z-50 shadow-lg px-6"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <img src={stylesIcon} alt="icon" className="w-4 h-4" />
          Styles
        </div>
        <div className="flex gap-4 text-sm underline">
          <button onClick={() => setSelectedStyles([])}>Effacer</button>
        </div>
      </div>

      {/* Liste des styles */}
      <div className="flex flex-wrap gap-2">
        {stylesList.map((style) => (
          <button
            key={style}
            onClick={() => toggleStyle(style)}
            className={`px-6 py-3 rounded-full border text-sm font-inter text-[#F2F2F2] text-[0.875rem] leading-normal ${
              isStyleSelected(style)
                ? 'bg-[#353535] border-white font-semibold'
                : 'border-[#7B7B7B] font-normal'
            }`}
          >
            {style}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StylesPopup;
