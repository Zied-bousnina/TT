import React from 'react';
import calendrIcon from '../assets/icons/calendar_icon.svg';

const DatePopup = ({ onSelectDate, onClear }) => {
  const options = [
    'Peu importe',
    'Cette semaine',
    'Ce mois',
    'Disponible demain',
  ];

  return (
    <div className="absolute left-0 top-full mt-3 w-64 bg-[#0A0A0A] text-white p-4 rounded-2xl z-50 px-6">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <img src={calendrIcon} alt="icon" className="w-4 h-4" />
          Quand ?
        </div>
        <button className="text-sm underline" onClick={onClear}>
          Effacer
        </button>
      </div>

      {options.map((label) => (
        <button
          key={label}
          onClick={() => onSelectDate(label)}
          className="inline-block px-6 text-sm py-3 rounded-full border whitespace-nowrap my-1"
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default DatePopup;
