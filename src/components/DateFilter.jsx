import { useRef, useState, useEffect } from 'react';
import calendrIcon from '../assets/icons/calendar_icon.svg';
import closeIcon from '../assets/icons/Icon_close.svg';

const DateFilter = ({
  selectedDate,
  setSelectedDate,
  stateLevel,
  selectedFilter,
  setSelectedFilter,
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setSelectedFilter(null);
        setShowPopup(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const options = [
    'Peu importe',
    "Aujourd'hui",
    'Demain',
    'Cette semaine',
    'Ce mois',
  ];

  return (
    <div className="relative" ref={popupRef}>
      <div
        className={`flex items-center gap-8 cursor-pointer px-3 py-2 rounded-3xl relative ${
          showPopup ? 'bg-[#393939]' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation();
          const next = !showPopup;
          setShowPopup(next);
          setSelectedFilter(next ? 'quand' : null);
        }}
      >
        <div className="flex flex-row items-center gap-2">
          <img src={calendrIcon} alt="calendar" className="w-4 h-4" />
          <div>
            <p
              className={`text-xs text-gray-400 ${
                stateLevel === 2 ? 'hidden' : ''
              }`}
            >
              Quand ?
            </p>
            <p className="font-roboto font-medium">{selectedDate}</p>
          </div>
        </div>

        {/* Trait ou croix */}
        {showPopup === false ? (
          selectedFilter === 'style' ? null : (
            <span className="w-px h-6 bg-gray-500 ml-4" />
          )
        ) : (
          <img
            src={closeIcon}
            alt="close"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedFilter(null);
              setShowPopup(false);
            }}
            className="w-4 h-4 ml-4 cursor-pointer"
          />
        )}
      </div>

      {showPopup && (
        <div className="absolute left-0 top-full mt-3 w-64 bg-black/60 backdrop-blur-sm text-white p-4 rounded-2xl z-50 shadow-lg px-6">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <img src={calendrIcon} alt="icon" className="w-4 h-4" />
              Quand ?
            </div>
            <button
              className="text-sm underline"
              onClick={() => {
                setSelectedFilter(null);
                setShowPopup(false);
                setSelectedDate('Peu importe');
              }}
            >
              Effacer
            </button>
          </div>

          {options.map((label) => (
            <button
              key={label}
              onClick={() => {
                setSelectedDate(label);
              }}
              className={`inline-block px-4 text-sm py-2 rounded-full border whitespace-nowrap my-1 ${
                selectedDate === label
                  ? 'bg-grey85 text-white border-white font-semibold'
                  : 'bg-black text-white border-white/30'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DateFilter;
