import React, { useState } from 'react';
import searchIcon from '../../assets/icons/searchIconFilter.svg';

const WhoMobileFilter = ({ expanded, onToggle }) => {
  const [value, setValue] = useState('');

  return (
    <div className="text-white text-base font-inter">
      <div
        className={`bg-[#1A1A1A] rounded-3xl px-4 py-4 transition-all duration-300 overflow-hidden ${
          expanded ? 'pb-6' : 'pb-4'
        }`}
      >
        {/* Zone de clic pour étendre/replier */}
        <div
          onClick={onToggle}
          className="flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <img src={searchIcon} alt="search" className="w-4 h-4" />
            <p className="text-[#FFFFFF] text-[0.875rem] font-normal leading-none">
              Qui ?
            </p>
          </div>
          <span className="text-[#B0B0B0] text-[0.875rem] font-inter truncate max-w-[12rem]">
            {!value
              ? 'Chercher un artiste'
              : value.length > 20
                ? `${value.slice(0, 20)}...`
                : value}
          </span>
        </div>

        {/* Formulaire visible uniquement si expanded === true */}
        {expanded && (
          <form
            onSubmit={(e) => e.preventDefault()}
            className="pt-4 transition-opacity duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center bg-[#454545] rounded-2xl pl-[1.12rem] py-3">
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Nom de ton artiste"
                className="flex-1 bg-transparent text-white placeholder:text-[#F2F2F2]/50 font-inter text-sm font-normal outline-none px-2"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default WhoMobileFilter;
