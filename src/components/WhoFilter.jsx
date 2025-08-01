import searchIcon from '../assets/icons/white_search_icon.svg';
import closeIcon from '../assets/icons/Icon_close.svg';
import { useState, useRef, useEffect } from 'react';
import WhoPopup from './WhoPopup';

const WhoFilter = ({
  selectedArtist,
  setSelectedArtist,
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

        <div className="flex flex-row justify-between">
          <div className="max-w-[6rem] overflow-hidden">
            <p
              className={`text-xs text-gray-400 ${stateLevel === 2 ? 'hidden' : ''}`}
            >
              Qui ?
            </p>
            <p
              className={`font-roboto font-medium truncate whitespace-nowrap ${
                !selectedArtist ? 'text-[#B0B0B0]' : ''
              }`}
              title={selectedArtist || 'Cherche un artiste'}
            >
              {selectedArtist || 'Cherche un artiste'}
            </p>
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="9"
            height="10"
            viewBox="0 0 9 10"
            fill="none"
          >
            <path
              d="M7.50586 1.2373C7.71485 1.02832 8.05371 1.02832 8.2627 1.2373C8.47168 1.44629 8.47168 1.78515 8.2627 1.99414L5.25684 5L8.2627 8.00586C8.47168 8.21485 8.47168 8.55371 8.2627 8.7627C8.05371 8.97168 7.71485 8.97168 7.50586 8.7627L4.5 5.75684L1.49414 8.7627C1.28515 8.97168 0.946291 8.97168 0.737305 8.7627C0.528319 8.55371 0.528319 8.21485 0.737305 8.00586L3.74316 5L0.737305 1.99414C0.528318 1.78515 0.528319 1.44629 0.737305 1.2373C0.946291 1.02832 1.28515 1.02832 1.49414 1.2373L4.5 4.24316L7.50586 1.2373Z"
              fill="#F2F2F2"
              stroke="#F2F2F2"
              stroke-width="0.2"
            />
          </svg>
        </div>

        {/* Trait vertical ou icône de fermeture */}
        {!showWhoPopup ? (
          selectedFilter === 'ou' ? null : (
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
        <WhoPopup
          onClose={() => {
            setShowWhoPopup(false);
            setSelectedFilter(null);
          }}
          onSelectArtist={(artist) => setSelectedArtist(artist)}
        />
      )}
    </div>
  );
};

export default WhoFilter;
