import React, { useState } from 'react';
import locationIcon from '../../assets/icons/location_icon.svg';
import arrowRight from '../../assets/icons/rightArrowButton.svg';

const WhereMobileFilter = ({ expanded, onToggle }) => {
  const [value, setValue] = useState('');
  const [selectedCity, setSelectedCity] = useState('Paris');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      setSelectedCity(value.trim());
      setValue('');
    }
  };

  return (
    <div className="text-white text-base font-inter">
      <div
        className={`bg-[#1A1A1A] rounded-3xl px-4 py-4 transition-all duration-300 overflow-hidden ${
          expanded ? 'pb-6' : 'pb-4'
        }`}
      >
        {/* Header cliquable */}
        <div
          onClick={onToggle}
          className="flex justify-between items-center cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <img src={locationIcon} alt="location" className="w-4 h-4" />
            <p className="text-[#FFFFFF] text-[0.875rem] font-normal leading-none">
              Où ?
            </p>
          </div>
          <span className="text-[#FFFFFF] text-[0.875rem] font-normal">
            {selectedCity.length > 20
              ? `${selectedCity.slice(0, 20)}...`
              : selectedCity}
          </span>
        </div>

        {expanded && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCity((prev) => (prev === 'Paris' ? '' : 'Paris'));
              }}
              className="w-fit mt-4 border border-white text-white px-6 py-2 rounded-full text-sm bg-transparent"
            >
              {selectedCity === '' ? 'Paris' : selectedCity}
            </button>

            <p className="text-[#B0B0B0] text-sm font-inter leading-snug mt-3">
              On n’est pas encore chez toi ? Dis-nous si tu souhaiterais voir
              les artistes de ta ville 😎
            </p>

            <form
              onSubmit={handleSubmit}
              onClick={(e) => e.stopPropagation()}
              className="mt-3"
            >
              <div className="flex items-center bg-[#2A2A2A] rounded-2xl pl-4 pr-2 py-3">
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Entre le nom de ta ville"
                  className="flex-1 bg-transparent text-white placeholder:text-[#F2F2F2]/50 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#1A1A1A] rounded-full w-8 h-8 flex items-center justify-center ml-2"
                >
                  <img src={arrowRight} alt="OK" className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default WhereMobileFilter;
