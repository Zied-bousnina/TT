import React, { useState, useEffect } from 'react';
import stylesIcon from '../../assets/icons/styles_icon.svg';

const mockStyles = [
  'Option1',
  'Option2',
  'Option3',
  'Option4',
  'Option5',
  'Option6',
  'Option7',
  'Option8',
  'Option9',
  'Option10',
  'Option11',
  'Option12',
  'Option13',
  'Option14',
  'Option15',
  'Option16',
];

const StylesMobileFilter = ({ expanded, onToggle }) => {
  const [selectedStyles, setSelectedStyles] = useState([]);

  // Par défaut, tous les styles sont sélectionnés
  useEffect(() => {
    setSelectedStyles(mockStyles);
  }, []);

  const toggleStyle = (style) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  };

  const clearAll = (e) => {
    e.stopPropagation();
    setSelectedStyles([]);
  };

  const getSummaryLabel = () => {
    if (selectedStyles.length === mockStyles.length) return 'Tous';
    if (selectedStyles.length === 0) return 'Sélectionne des styles';
    if (selectedStyles.length <= 2) return selectedStyles.join(', ');
    return `${selectedStyles.slice(0, 2).join(', ')}, +${selectedStyles.length - 2}`;
  };

  return (
    <div className="text-white text-base font-inter">
      <div
        className={`bg-[#1A1A1A] rounded-3xl px-4 py-4 transition-all duration-300 overflow-hidden ${
          expanded ? 'pb-6' : 'pb-4'
        }`}
      >
        {/* En-tête cliquable */}
        <div
          onClick={onToggle}
          className="flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <img src={stylesIcon} alt="styles" className="w-4 h-4" />
            <p className="text-[#FFFFFF] text-[0.875rem] font-normal leading-none">
              Styles
            </p>
          </div>

          {/* Résumé sélection si fermé */}
          {!expanded && (
            <span className="text-[#FFFFFF] text-[0.75rem] font-normal leading-none">
              {getSummaryLabel()}
            </span>
          )}

          {/* Bouton Tout effacer si ouvert */}
          {expanded && (
            <button
              onClick={clearAll}
              className="text-[#FFFFFF] text-[0.75rem] underline underline-offset-2 font-normal"
            >
              Tout effacer
            </button>
          )}
        </div>

        {/* Zone de sélection visible uniquement si étendu */}
        {expanded && (
          <div className="pt-4 flex flex-wrap gap-2">
            {mockStyles.map((style, i) => {
              const selected = selectedStyles.includes(style);
              return (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStyle(style);
                  }}
                  className={`px-6 py-2 rounded-full text-sm transition font-inter ${
                    selected
                      ? 'border-2 border-white text-white bg-[#2F2F2F]'
                      : 'border border-white text-white bg-[#2F2F2F]'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StylesMobileFilter;
