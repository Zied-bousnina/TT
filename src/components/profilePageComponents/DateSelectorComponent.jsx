import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';

import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);
dayjs.locale('fr');

import nextGrey from '../../assets/icons/next_flash_grey_icon.svg';
import nextWhite from '../../assets/icons/next_flash_white_icon.svg';
import previousGrey from '../../assets/icons/previous_flash_grey_icon.svg';
import previousWhite from '../../assets/icons/previous-flash-white icon.svg';

const DateSelectorComponent = ({
  selectedDate,
  setSelectedDate,
  availableDates = [],
}) => {
  const today = dayjs();
  const todayMonday = today.startOf('week');
  const [currentMonday, setCurrentMonday] = useState(todayMonday);

  const daysShort = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];



  const goToNextWeek = () => {
    setCurrentMonday(currentMonday.add(7, 'day'));
  };

  const goToPreviousWeek = () => {
    const previousMonday = currentMonday.subtract(7, 'day');
    if (previousMonday.isBefore(todayMonday)) return;
    setCurrentMonday(previousMonday);
  };

  const isAtMinWeek = currentMonday.isSameOrBefore(todayMonday);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between w-full">
        <button
          onClick={goToPreviousWeek}
          disabled={isAtMinWeek}
          className={`transition-opacity duration-200 ${
            isAtMinWeek ? 'opacity-30 cursor-not-allowed' : 'opacity-100'
          }`}
        >
          <img
            src={isAtMinWeek ? previousGrey : previousWhite}
            alt="Précédent"
            className="w-[1.875rem] h-[1.875rem]"
          />
        </button>

        <p className="text-white font-inter text-[1.25rem] font-semibold capitalize">
          {currentMonday.format('MMMM')}
        </p>

        <button onClick={goToNextWeek}>
          <img
            src={nextWhite}
            alt="Suivant"
            className="w-[1.875rem] h-[1.875rem]"
          />
        </button>
      </div>

      <div className="flex flex-row justify-between w-full">
        {Array.from({ length: 7 }).map((_, i) => {
          const date = currentMonday.add(i, 'day');
          const label = daysShort[i];
          const isSelected = selectedDate && dayjs(selectedDate).isSame(date, 'day');
          const isPast = date.isBefore(today, 'day');
          const isAvailable = availableDates.includes(date.format('YYYY-MM-DD'));
          const isDisabled = isPast || !isAvailable;

          return (
            <div
              key={i}
              className={`flex flex-col items-center cursor-pointer rounded-xl
                ${isSelected ? 'bg-white' : ''}
                ${isDisabled ? 'opacity-40 pointer-events-none' : ''}
              `}
              onClick={() => {
                if (!isDisabled) {
                  setSelectedDate(date.format('YYYY-MM-DD'));
                }
              }}
            >
              <p
                className={`text-center font-inter text-[0.75rem] leading-[1.625rem] tracking-[0.01875rem] ${
                  isSelected
                    ? 'text-black font-medium'
                    : 'text-white/50 font-normal'
                }`}
              >
                {label}
              </p>

              <div
                className={`w-10 h-10 flex items-center justify-center rounded-[0.9375rem] ${
                  isSelected ? 'text-black font-bold' : 'text-white'
                }`}
              >
                {date.date()}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DateSelectorComponent;
