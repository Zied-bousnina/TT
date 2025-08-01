import React, { useState } from 'react';
import sortIcon from '../../assets/icons/sort_icon.svg'; // Remplace par l'icône réelle

const sortOptions = ['Popularité', 'Disponibilité', 'Note'];

const PopularityMobilFilter = ({ expanded, onToggle }) => {
  const [selected, setSelected] = useState('Popularité');

  const handleSelect = (option) => {
    setSelected(option);
  };

  return (
    <div className="text-white text-base font-inter">
      <div
        className={`bg-[#1A1A1A] rounded-3xl px-4 py-4 transition-all duration-300 overflow-hidden ${
          expanded ? 'pb-6' : 'pb-4'
        }`}
      >
        {/* En-tête */}
        <div
          onClick={onToggle}
          className="flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <img src={sortIcon} alt="sort" className="w-4 h-4" />
            <p className="text-[#FFFFFF] font-inter text-[0.875rem] font-normal leading-none">
              Trier par
            </p>
          </div>
          {!expanded && (
            <span className="text-[#FFFFFF] text-[0.875rem] font-normal leading-none">
              {selected}
            </span>
          )}
        </div>

        {/* Options si ouvert */}
        {expanded && (
          <div className="pt-4 flex flex-wrap gap-2">
            {sortOptions.map((option) => {
              const isSelected = selected === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(option);
                  }}
                  className={`px-6 py-2 rounded-full text-sm transition font-inter ${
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

export default PopularityMobilFilter;
