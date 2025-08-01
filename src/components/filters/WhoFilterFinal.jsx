import React, { useState } from 'react';
import WhoPopup from '../WhoPopup';
import { useFilters } from '../../contexts/FiltersContext';
import machine from '../../assets/images/machine.png';
import tattoo from '../../assets/icons/tatouage_search_icon.png';
import flash from '../../assets/icons/flash_search_icon.png';

const WhoFilterFinal = ({ stateLevel, setSelectedFilter, selectedFilter, onChange }) => {
  const isSelected = selectedFilter === 'who';
  const { filters } = useFilters();
  const selectedArtist = filters.who;

  // 🔹 Choisir l'image selon filters.type
  const getImageByType = () => {
    switch (filters.type) {
      case 'artistes':
        return machine;
      case 'flashs':
        return flash;
      case 'tatouages':
        return tattoo;
      default:
        return machine;
    }
  };

  const [inputValue, setInputValue] = useState(selectedArtist);

  return (
    <>
      <div
        onClick={() => {
          setInputValue(selectedArtist);
          setSelectedFilter('who');
        }}
        className={`flex justify-between items-center py-4 px-[0.56rem] rounded-full cursor-pointer ${
          isSelected ? 'bg-[#393939]' : ''
        }`}
      >
        <div className="flex flex-row gap-2 items-center">
          {/* 🔹 Afficher l'image uniquement si stateLevel === 2 */}
          {stateLevel === 2 && (
            <img
              src={getImageByType()}
              className="w-[1.375rem] h-[1.375rem]"
              alt="icon"
            />
          )}

          <svg
            className="flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M13 13L9.53548 9.53548M9.53548 9.53548C10.4732 8.59781 10.9999 7.32605 10.9999 5.99997C10.9999 4.6739 10.4732 3.40213 9.53548 2.46446C8.59781 1.52678 7.32605 1 5.99997 1C4.6739 1 3.40213 1.52678 2.46446 2.46446C1.52678 3.40213 1 4.6739 1 5.99997C1 7.32605 1.52678 8.59781 2.46446 9.53548C3.40213 10.4732 4.6739 10.9999 5.99997 10.9999C7.32605 10.9999 8.59781 10.4732 9.53548 9.53548Z"
              stroke="#F2F2F2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col justify-between min-w-0">
            {stateLevel !== 2 && (
              <p className="text-[#F2F2F2] text-[0.75rem] font-semibold">Qui ?</p>
            )}
            <p
              className={`text-[0.875rem] truncate ${
                stateLevel === 2 ? 'text-[#F2F2F2]' : 'text-[rgba(242,242,242,0.6)]'
              }`}
            >
              {selectedArtist
                ? selectedArtist
                : stateLevel === 2
                ? 'Tous'
                : 'Cherche un artiste'}
            </p>
          </div>
        </div>

        {selectedFilter === 'who' && (
          <div
            className="p-[0.4375rem;] cursor-pointer transition-transform duration-200 hover:scale-125"
            onClick={(e) => {
              e.stopPropagation();
              onChange('');
              setSelectedFilter('');
            }}
          >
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
                strokeWidth="0.2"
              />
            </svg>
          </div>
        )}
      </div>

      {selectedFilter === 'who' && (
        <WhoPopup
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSelectArtist={(artist) => {
            onChange(artist);
            setSelectedFilter('');
          }}
          onClear={() => {
            onChange('');
            setSelectedFilter('');
          }}
          onClose={() => setSelectedFilter('')}
        />
      )}
    </>
  );
};

export default WhoFilterFinal;
