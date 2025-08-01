import React from 'react';
import LocationPopup from '../LocationPopup';
import { useFilters } from '../../contexts/FiltersContext';

const WhereFilterFinal = ({
  stateLevel,
  setSelectedFilter,
  selectedFilter,
  onChange,
}) => {
  const isSelected = selectedFilter === 'where';
  const { filters } = useFilters();
  const selectedCity = filters.where || 'Paris';

  return (
    <>
      <div
        onClick={() => setSelectedFilter('where')}
        className={`flex justify-between items-center py-4 px-[0.56rem] rounded-full cursor-pointer ${
          isSelected ? 'bg-[#393939]' : ''
        }`}
      >
        <div className="flex flex-row gap-2 items-center">
          <svg
            className="flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="16"
            viewBox="0 0 13 16"
            fill="none"
          >
            <path
              d="M7.3 6.1C7.3 6.31217 7.21571 6.51566 7.06569 6.66569C6.91566 6.81572 6.71217 6.9 6.5 6.9C6.28783 6.9 6.08434 6.81572 5.93431 6.66569C5.78429 6.51566 5.7 6.31217 5.7 6.1C5.7 5.88783 5.78429 5.68434 5.93431 5.53431C6.08434 5.38429 6.28783 5.3 6.5 5.3C6.71217 5.3 6.91566 5.38429 7.06569 5.53431C7.21571 5.68434 7.3 5.88783 7.3 6.1Z"
              fill="#F2F2F2"
            />
            <path
              d="M12.5 6.5C12.5 12.2136 6.5 15.5 6.5 15.5C6.5 15.5 0.5 12.2136 0.5 6.5C0.5 4.9087 1.13214 3.38258 2.25736 2.25736C3.38258 1.13214 4.9087 0.5 6.5 0.5C8.0913 0.5 9.61742 1.13214 10.7426 2.25736C11.8679 3.38258 12.5 4.9087 12.5 6.5Z"
              stroke="#F2F2F2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col justify-between min-w-0">
            {stateLevel !== 2 && (
              <p className="text-[#F2F2F2] text-[0.75rem] font-semibold">Où ?</p>
            )}
            <p
              className={`text-[0.875rem] truncate ${
                stateLevel === 2
                  ? 'text-[#F2F2F2]'
                  : 'text-[rgba(242,242,242,0.6)]'
              }`}
            >
              {selectedCity}
            </p>
          </div>
        </div>

        {selectedFilter === "where" && (
          <div className="p-[0.4375rem;] cursor-pointer transition-transform duration-200 hover:scale-125" onClick={(e) => {
                e.stopPropagation();
                onChange('');
                setSelectedFilter('');
              }}>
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

      {isSelected && (
        <LocationPopup
          onSelectCity={(city) => {
            onChange(city || 'Paris');
            setSelectedFilter('');
          }}
          onClose={() => setSelectedFilter('')}
        />
      )}
    </>
  );
};

export default WhereFilterFinal;
