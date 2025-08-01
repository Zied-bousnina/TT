import React, { useRef, useState, useEffect } from 'react';
import previousGrey from '../../assets/icons/previous_flash_grey_icon.svg';
import nextGrey from '../../assets/icons/next_flash_grey_icon.svg';
import previousWhite from '../../assets/icons/previous-flash-white icon.svg';
import nextWhite from '../../assets/icons/next_flash_white_icon.svg';
import {
  useFavourites,
  isFlashFavorite,
} from '../../contexts/FavouriteContext';


const FlashsSection = ({ openGallery, description, flashs = [], reserverFlash }) => {
  const scrollRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [isWide, setIsWide] = useState(window.innerWidth > 950);
  const { favouriteFlashs, toggleFlash } = useFavourites();

  const checkScrollPosition = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setAtStart(scrollLeft <= 0);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth);
  };

  useEffect(() => {
    checkScrollPosition();

    const handleResize = () => setIsWide(window.innerWidth > 950);
    const ref = scrollRef.current;

    if (ref) {
      ref.addEventListener('scroll', checkScrollPosition);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      if (ref) ref.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollLeft = () =>
    scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' });
  const scrollRight = () =>
    scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' });

  return (
    <>
      <div className="flex flex-col gap-6 scroll-mt-24" id="flashs">
        <p className="text-white font-inter text-base font-normal leading-normal">
          {description}
        </p>

        <div className="h-[1px] w-full bg-[#303030] rounded-full" />

        <div className="flex flex-row justify-between items-center">
          <p className="text-white font-inter text-[1.375rem] font-semibold leading-normal">
            Flashs
          </p>
          <div className="flex gap-2">
            <button onClick={scrollLeft} disabled={atStart}>
              <img
                src={atStart ? previousGrey : previousWhite}
                alt="Précédent"
                className="w-6"
              />
            </button>
            <button onClick={scrollRight} disabled={atEnd}>
              <img
                src={atEnd ? nextGrey : nextWhite}
                alt="Suivant"
                className="w-6"
              />
            </button>
          </div>
        </div>

        <div
          className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
          ref={scrollRef}
        >
          <div className="flex gap-6 px-4">
          {flashs.slice(0, 10).map((flash, index) => {
  const isFavorite = isFlashFavorite(favouriteFlashs, flash.id);

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleFlash(flash.id, !isFavorite);
  };

  return (
    <div
      key={index}
      className={`
        relative flex-shrink-0 aspect-square rounded-xl text-white text-center overflow-hidden
        ${isWide ? 'w-[calc(33.333%-0.75rem)]' : 'w-[calc(50%-0.75rem)]'}
      `}
      onClick={() => reserverFlash(flash)}
    >
      {flash?.image ? (
        <img
          src={flash.image}
          alt={`Flash ${index}`}
          className="w-full h-full object-cover rounded-xl cursor-pointer"
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full px-2 text-sm text-gray-300">
          Vide
        </div>
      )}

      {/* Bouton cœur */}
      <button
        className="absolute top-2 right-2 z-10 p-1"
        onClick={handleToggleFavorite}
      >
        {isFavorite ? (
          <svg width="28" height="28" viewBox="0 0 44 42" fill="none">
            <path
              d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
              fill="#EF4961"
              stroke="#EF4961"
              strokeWidth="2"
            />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 44 42" fill="none">
            <path
              d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
              fill="black"
              fillOpacity="0.5"
              stroke="#F2F2F2"
              strokeWidth="2"
            />
          </svg>
        )}
      </button>
    </div>
  );
})}
          </div>
        </div>
      </div>

      <button
        className="mt-6 px-6 py-3 bg-white text-black rounded-full font-medium text-base leading-normal font-inter"
        onClick={openGallery}
      >
        Voir les {flashs.length} flashs
      </button>
    </>
  );
};

export default FlashsSection;
