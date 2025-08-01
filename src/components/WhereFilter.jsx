import locationIcon from '../assets/icons/location_icon.svg';
import closeIcon from '../assets/icons/Icon_close.svg';
import LocationPopup from './LocationPopup';
import { useState, useRef, useEffect } from 'react';

const WhereFilter = ({
  selectedCity,
  setSelectedCity,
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

  return (
    <div className="relative" ref={popupRef}>
      <div
        className={`flex items-center gap-6 cursor-pointer justify-between px-3 py-2 rounded-3xl relative ${
          showPopup ? 'bg-[#393939]' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation();
          const next = !showPopup;
          setSelectedFilter(next ? 'ou' : null);
          setShowPopup(next);
        }}
      >
        <div className="flex flex-row items-center gap-2">
          <img src={locationIcon} alt="location" className="w-4 h-4" />
          <div>
            <p
              className={`text-xs text-gray-400 ${
                stateLevel === 2 ? 'hidden' : ''
              }`}
            >
              Où ?
            </p>
            <p className="font-roboto font-medium">{selectedCity}</p>
          </div>
        </div>

        {/* Trait ou icône fermeture */}
        {showPopup === false ? (
          selectedFilter !== 'quand' ? (
            <span className="w-px h-6 bg-gray-500 ml-4" />
          ) : null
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
        <LocationPopup
          onClose={() => {
            setSelectedFilter(null);
            setShowPopup(false);
          }}
          onSelectCity={(city) => {
            setSelectedCity(city);
            setSelectedFilter(null);
            setShowPopup(false);
          }}
        />
      )}
    </div>
  );
};

export default WhereFilter;
