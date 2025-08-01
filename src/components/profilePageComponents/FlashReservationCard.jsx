import React, { useEffect } from 'react';
import { keyToLabel, labelToKey } from '../../utils/flashUtils'; // adapte le chemin selon ton projet

const FlashReservationCard = ({
  selectedSize,
  setSelectedSize,
  selectedPlacement,
  setSelectedPlacement,
  handleReservation,
  flashDetails,
  setFullscreenFlash,
  artisteConfig,
}) => {
  const isDisabled = !selectedSize || !selectedPlacement;

  console.log('emplacements :', artisteConfig);

  return (
    <>
      <div className="flex flex-row gap-6">
        <img
          onClick={() => setFullscreenFlash(true)}
          src={flashDetails.image}
          alt="flash"
          className="w-[13.75rem] h-[13.75rem] cursor-pointer object-cover rounded-[1.25rem] aspect-square shadow-[0px_6px_16px_0px_rgba(0,0,0,0.12)]"
        />
        <div className="flex flex-col justify-center items-start">
          <p className="text-white font-inter text-[1.375rem] font-semibold leading-none mb-[0.38rem]">
            Nom du Flash
          </p>
          <p className="text-white font-inter text-sm italic font-normal leading-none mb-4">
            Par {flashDetails.artiste_name}
          </p>
          {flashDetails.description && (
            <p className="text-white/50 font-inter text-base font-normal leading-none mb-6">
              {flashDetails.description}.
            </p>
          )}
          <p className="text-white font-inter text-[2rem] font-semibold leading-none w-full h-[2rem] mb-[0.38rem]">
            {artisteConfig.arrhes} €
          </p>
          <p className="text-[#F2F2F2] font-inter text-sm font-normal leading-none mb-4">
            (arrhes à la réservation)
          </p>
          <p className="text-white/50 font-inter text-sm font-normal leading-none">
            Estimation :{' '}
            {selectedSize
              ? `à partir de ${flashDetails.prix[labelToKey(selectedSize)]} €`
              : '0 €'}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6 w-full">
        <p className="text-white font-inter text-[1.375rem] font-semibold leading-none">
          Taille
        </p>
        <div className="flex flex-row flex-wrap gap-2">
          {Object.entries(flashDetails.prix).map(([key, price], idx) => {
            const sizeMap = {
              petit: '-5 cm',
              moyen: '5-10 cm',
              grand: '10-15 cm',
              tres_grand: '+15 cm',
            };

            const label = keyToLabel[key] || key;
            const sizeText = sizeMap[key] || '';
            const active = selectedSize === label;

            return (
              <button
                key={idx}
                onClick={() => setSelectedSize(label)}
                className={`flex flex-col items-center px-6 py-3 text-white text-center transition ${
                  active
                    ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                    : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                } rounded-[1.875rem]`}
              >
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-white/70">{sizeText}</p>
              </button>
            );
          })}
        </div>

        <p className="text-white font-inter text-[1.375rem] font-semibold leading-none">
          Emplacement
        </p>
        <div className="flex flex-row flex-wrap gap-2">
          <div className="flex flex-row flex-wrap gap-2">
            {[
              'Main',
              'Bras',
              'Epaule',
              'Cou',
              'Poitrine',
              'Dos',
              'Ventre',
              'Jambe',
              'Autre',
            ]
              .filter((key) => key.trim() !== '') // Ignore les entrées vides
              .map((key, idx) => {
                const label =
                  key.charAt(0).toUpperCase() + key.slice(1).toLowerCase();
                const active = selectedPlacement === label;

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedPlacement(label)}
                    className={`flex flex-col items-center px-6 py-3 text-white text-center transition ${
                      active
                        ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                        : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                    } rounded-[1.875rem]`}
                  >
                    <p className="text-sm font-medium">{label}</p>
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-2 mt-6">
        <button
          onClick={handleReservation}
          disabled={isDisabled}
          className={`flex h-12 px-6 w-full justify-center items-center gap-[0.375rem] self-stretch rounded-[1.875rem] font-inter text-base font-medium transition ${
            isDisabled
              ? 'bg-[#444444] text-white/40 cursor-not-allowed'
              : 'bg-[#F2F2F2] text-black'
          }`}
        >
          Réserver ce flash
        </button>
        <p className="text-white text-center font-inter text-xs font-normal leading-none">
          La taille et l’emplacement peuvent être changés plus tard.
        </p>
      </div>
    </>
  );
};

export default FlashReservationCard;
