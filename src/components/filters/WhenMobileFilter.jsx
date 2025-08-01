import React, { useState, useEffect } from 'react';
import calendarIcon from '../../assets/icons/calendar_icon.svg';

const dateOptions = [
  'Peu importe',
  'Aujourd’hui',
  'Demain',
  'Cette semaine',
  'Ce mois',
];

const WhenMobileFilter = ({ expanded, onToggle }) => {
  const [selectedOption, setSelectedOption] = useState('Peu importe');

  // Si la sélection devient vide, on remet par défaut "Peu importe"
  useEffect(() => {
    if (!selectedOption) {
      setSelectedOption('Peu importe');
    }
  }, [selectedOption]);

  const handleSelect = (option) => {
    // Si on clique à nouveau sur une option sélectionnée (sauf "Peu importe"), on désélectionne
    if (option === selectedOption && option !== 'Peu importe') {
      setSelectedOption('');
    } else {
      setSelectedOption(option);
    }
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
            <img src={calendarIcon} alt="calendar" className="w-4 h-4" />
            <p className="text-[#FFFFFF] text-[0.875rem] font-normal leading-none">
              Quand ?
            </p>
          </div>
          <span className="text-[#FFFFFF] text-[0.875rem] font-normal">
            {selectedOption}
          </span>
        </div>

        {/* Options visibles si expandu */}
        {expanded && (
          <div className="pt-4 flex flex-wrap gap-2">
            {dateOptions.map((option) => {
              const isSelected = selectedOption === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(option);
                  }}
                  className={`px-6 py-2 rounded-full text-sm font-inter transition ${
                    isSelected
                      ? 'border-2 border-white text-white bg-[#2F2F2F]'
                      : 'border border-white text-white bg-[#2F2F2F]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default WhenMobileFilter;
