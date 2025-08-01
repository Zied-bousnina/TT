import React, { useState, forwardRef } from 'react';
import FullScreenTattooModal from './FullScreenTattooModal';

const TattooGallerySection = forwardRef(
  ({ openGallery, tattouages = [], name }, ref) => {
    const [selected, setSelected] = useState(null);

    const imagesToDisplay = tattouages.slice(0, 5); // max 5 images

    if (imagesToDisplay.length === 0) return null;

    return (
      <div
        className="relative rounded-xl overflow-hidden scroll-mt-24"
        id="portfolio"
        ref={ref}
      >
        <div className="flex flex-row gap-2 flex-wrap">
          {/* Image principale à gauche */}
          <img
            src={imagesToDisplay[0].image}
            alt="Tattoo 1"
            className="w-[60vw] sm:w-[50vw] md:w-[40vw] lg:w-[32.75rem] h-[40vw] sm:h-[30vw] md:h-[24vw] lg:h-[32.75rem] object-cover rounded-xl cursor-pointer"
            onClick={() => openGallery('tattouage')}
          />

          {/* Grid 4 images à droite */}
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              {imagesToDisplay[1] && (
                <img
                  src={imagesToDisplay[1].image}
                  alt="Tattoo 2"
                  className="w-[28vw] sm:w-[22vw] md:w-[18vw] lg:w-[16.125rem] h-[20vw] sm:h-[18vw] md:h-[14vw] lg:h-[16.125rem] object-cover rounded-xl cursor-pointer"
                  onClick={() => openGallery('tattouage')}
                />
              )}
              {imagesToDisplay[2] && (
                <img
                  src={imagesToDisplay[2].image}
                  alt="Tattoo 3"
                  className="w-[28vw] sm:w-[22vw] md:w-[18vw] lg:w-[16.125rem] h-[20vw] sm:h-[18vw] md:h-[14vw] lg:h-[16.125rem] object-cover rounded-xl cursor-pointer"
                  onClick={() => openGallery('tattouage')}
                />
              )}
            </div>
            <div className="flex gap-2">
              {imagesToDisplay[3] && (
                <img
                  src={imagesToDisplay[3].image}
                  alt="Tattoo 4"
                  className="w-[28vw] sm:w-[22vw] md:w-[18vw] lg:w-[16.125rem] h-[20vw] sm:h-[18vw] md:h-[14vw] lg:h-[16.125rem] object-cover rounded-xl cursor-pointer"
                  onClick={() => openGallery('tattouage')}
                />
              )}
              {imagesToDisplay[4] && (
                <img
                  src={imagesToDisplay[4].image}
                  alt="Tattoo 5"
                  className="w-[28vw] sm:w-[22vw] md:w-[18vw] lg:w-[16.125rem] h-[20vw] sm:h-[18vw] md:h-[14vw] lg:h-[16.125rem] object-cover rounded-xl cursor-pointer"
                  onClick={() => openGallery('tattouage')}
                />
              )}
            </div>
          </div>
        </div>

        {/* Bouton flottant */}
        <button
          className="absolute bottom-4 right-4 bg-white text-black px-4 py-2 text-sm rounded-full border border-black shadow-md hover:bg-gray-100"
          onClick={() => openGallery('tattouage')}
        >
          Afficher toutes les photos
        </button>

        {/* Fullscreen modal */}
        {selected && (
          <FullScreenTattooModal
            tattouage={selected}
            onClose={() => setSelected(null)}
            onPrev={() => {
              const current = imagesToDisplay.findIndex(
                (t) => t.id === selected.id
              );
              const prevIndex =
                (current - 1 + imagesToDisplay.length) % imagesToDisplay.length;
              setSelected(imagesToDisplay[prevIndex]);
            }}
            onNext={() => {
              const current = imagesToDisplay.findIndex(
                (t) => t.id === selected.id
              );
              const nextIndex = (current + 1) % imagesToDisplay.length;
              setSelected(imagesToDisplay[nextIndex]);
            }}
            currentIndex={imagesToDisplay.findIndex(
              (t) => t.id === selected?.id
            )}
            total={imagesToDisplay.length}
            name={name}
          />
        )}
      </div>
    );
  }
);

export default TattooGallerySection;
