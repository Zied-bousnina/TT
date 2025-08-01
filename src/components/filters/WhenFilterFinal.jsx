import React from 'react';
import DatePopup from '../DatePopup';
import { useFilters } from '../../contexts/FiltersContext';

const WhenFilterFinal = ({
  stateLevel,
  setSelectedFilter,
  selectedFilter,
  onChange,
}) => {
  const isSelected = selectedFilter === 'when';

  const { filters } = useFilters();
  const selectedWhen = filters.when;

  return (
    <>
      <div
        onClick={() => setSelectedFilter('when')}
        className={`flex justify-between items-center py-4 px-[0.56rem] rounded-full cursor-pointer ${
          isSelected ? 'bg-[#393939]' : ''
        }`}
      >
        <div className="flex flex-row gap-2 items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M3.5 1V2.5M10.5 1V2.5M1 11.5V4C1 3.60218 1.15804 3.22064 1.43934 2.93934C1.72064 2.65804 2.10218 2.5 2.5 2.5H11.5C11.8978 2.5 12.2794 2.65804 12.5607 2.93934C12.842 3.22064 13 3.60218 13 4V11.5M1 11.5C1 11.8978 1.15804 12.2794 1.43934 12.5607C1.72064 12.842 2.10218 13 2.5 13H11.5C11.8978 13 12.2794 12.842 12.5607 12.5607C12.842 12.2794 13 11.8978 13 11.5M1 11.5V6.5C1 6.10218 1.15804 5.72064 1.43934 5.43934C1.72064 5.15804 2.10218 5 2.5 5H11.5C11.8978 5 12.2794 5.15804 12.5607 5.43934C12.842 5.72064 13 6.10218 13 6.5V11.5"
              stroke="#F2F2F2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col justify-between min-w-0">
            {stateLevel !== 2 && (
              <p className="text-[#F2F2F2] font-inter text-[0.75rem] font-semibold leading-normal truncate">
                Quand ?
              </p>
            )}
            <p
              className={`font-inter text-[0.875rem] font-normal leading-normal truncate ${
                stateLevel === 2
                  ? 'text-[#F2F2F2]'
                  : 'text-[rgba(242,242,242,0.6)]'
              }`}
            >
              {selectedWhen || 'Peu importe'}
            </p>
          </div>
        </div>

        {selectedFilter === 'when' && (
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
        <DatePopup
          onSelectDate={(value) => {
            onChange(value);
            setSelectedFilter('');
          }}
          onClear={() => {
            onChange('');
            setSelectedFilter('');
          }}
        />
      )}
    </>
  );
};

export default WhenFilterFinal;
