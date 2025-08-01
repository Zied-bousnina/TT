import { useEffect, useMemo } from 'react';
import DateSelectorComponent from './DateSelectorComponent';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';

const FlashAvailabilitySection = ({
  shopList,
  currentShopIndex,
  setCurrentShopIndex,
  currentShop,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  reserveButtonClick,
}) => {
  useEffect(() => {
    setSelectedTime(null);
  }, [selectedDate]);

  // 🔍 Liste des dates disponibles dans l'agenda (YYYY-MM-DD)
  const availableDates = useMemo(() => {
    return [
      ...new Set(
        currentShop?.agenda?.map((entry) => entry.date)
      ),
    ];
  }, [currentShop]);

  // 🔍 Créneaux horaires pour le jour sélectionné
  const allTimes = useMemo(() => {
    if (!selectedDate || !currentShop?.agenda) return [];

    return currentShop.agenda
      .filter((entry) => entry.date === selectedDate)
      .map((entry) => ({
        time: entry.Time,
        isBooked: entry.is_booked,
      }));
  }, [selectedDate, currentShop]);

  return (
    <>
      {/* Lieu du rendez-vous */}
      <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-none">
        Lieu du rendez-vous
      </p>

      {/* Boutons shops */}
      <div className="flex justify-between">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {shopList.map((shop, index) => {
            const isSelected = index === currentShopIndex;
            return (
              <button
                key={index}
                onClick={() => setCurrentShopIndex(index)}
                className={`flex flex-col items-center px-6 py-3 text-white text-center transition
                  ${
                    isSelected
                      ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                      : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                  }
                  rounded-full`}
              >
                <p
                  className={`font-inter text-[1rem] leading-normal text-[#F2F2F2] ${
                    isSelected ? 'font-semibold' : 'font-normal'
                  }`}
                >
                  {shop.name}
                </p>
                <p
                  className={`text-[0.875rem] text-[rgba(242,242,242,0.5)] font-inter leading-normal ${
                    isSelected ? 'font-semibold' : 'font-normal'
                  }`}
                >
                  {shop.city}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Galerie d'images */}
      <div className="w-full overflow-hidden">
        <div className="flex overflow-x-auto gap-2 scrollbar-hide scroll-smooth">
          {currentShop.images?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Shop ${index}`}
              className="w-[9.66669rem] h-[9.66669rem] object-cover rounded-xl"
            />
          ))}
        </div>
      </div>

      <div className="w-full h-[1px] bg-[#393939] rounded-full" />

      {/* Choix de la date & heure */}
      <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-none">
        Choix de la date & heure
      </p>

      <DateSelectorComponent
        setSelectedDate={setSelectedDate}
        selectedDate={selectedDate}
        availableDates={availableDates}
      />

      {/* Heures disponibles */}
      <div className="grid grid-cols-3 gap-2 w-full">
        {allTimes.map(({ time, isBooked }, i) => {
          const active = selectedTime === time;
          return (
            <button
              key={i}
              onClick={() => {
                if (!isBooked) setSelectedTime(active ? null : time);
              }}
              disabled={isBooked}
              className={`flex items-center justify-center px-6 py-3 text-center transition rounded-[1.875rem]
                ${
                  active
                    ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                    : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                }
                ${isBooked ? 'opacity-30 cursor-not-allowed' : ''}
              `}
            >
              <p
                className={`text-[1rem] font-inter leading-none ${
                  active
                    ? 'font-semibold text-[#F2F2F2]'
                    : 'font-normal text-[#F2F2F2]'
                }`}
              >
                {time}
              </p>
            </button>
          );
        })}
      </div>

      <button
        disabled={!selectedTime}
        className={`flex h-12 px-6 py-3 justify-center items-center gap-[0.375rem] self-stretch rounded-[1.875rem] transition-all
          ${
            !selectedTime
              ? 'bg-[#444444] text-white/40 cursor-not-allowed'
              : 'bg-[#F2F2F2] text-black'
          }`}
        onClick={reserveButtonClick}
      >
        Sélectionner ce rendez-vous
      </button>
    </>
  );
};

export default FlashAvailabilitySection;
