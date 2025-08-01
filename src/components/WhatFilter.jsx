import searchIcon from '../assets/icons/white_search_icon.svg';
import closeIcon from '../assets/icons/Icon_close.svg';
import { useState, useRef, useEffect } from 'react';
import WhoPopup from './WhoPopup';
import WhatPopup from './WhatPopup';

const WhatFilter = ({
  selectedKeyWorld,
  setSelectedKeyWorld,
  stateLevel,
  selectedFilter,
  setSelectedFilter,
}) => {
  const [showWhoPopup, setShowWhoPopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowWhoPopup(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={popupRef}>
      <div
        className={`flex items-center gap-4 cursor-pointer px-3 py-2 rounded-3xl relative max-w-[13rem] ${
          showWhoPopup ? 'bg-[#393939]' : ''
        }`}
        onClick={() => {
          setShowWhoPopup(true);
          setSelectedFilter('who');
        }}
      >
        <img src={searchIcon} alt="search" className="w-4 h-4" />

        {/* Texte "Qui ?" + Nom artiste tronqué */}
        <div className="max-w-[6rem] overflow-hidden">
          <p
            className={`text-xs text-gray-400 ${stateLevel === 2 ? 'hidden' : ''}`}
          >
            Quoi ?
          </p>
          <p
            className={`font-roboto font-medium truncate whitespace-nowrap ${
              !selectedKeyWorld ? 'text-[#B0B0B0]' : ''
            }`}
            title={selectedKeyWorld || 'Cherche par mot-clé'}
          >
            {selectedKeyWorld || 'Cherche par mot-clé'}
          </p>
        </div>

        {/* Trait vertical ou icône de fermeture */}
        {!showWhoPopup ? (
          selectedFilter === 'quand' ? null : (
            <span className="w-px h-6 bg-gray-500 ml-4" />
          )
        ) : (
          <img
            src={closeIcon}
            alt="close"
            onClick={(e) => {
              e.stopPropagation();
              setShowWhoPopup(false);
            }}
            className="w-4 h-4 ml-4 cursor-pointer"
          />
        )}
      </div>

      {/* Popup de sélection */}
      {showWhoPopup && (
        <WhatPopup
          onClose={() => {
            setShowWhoPopup(false);
            setSelectedFilter(null);
          }}
          onSelectWord={(word) => setSelectedKeyWorld(word)}
        />
      )}
    </div>
  );
};

export default WhatFilter;
