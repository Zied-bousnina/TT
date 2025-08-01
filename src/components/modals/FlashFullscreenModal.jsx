import React from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import shareIcon from '../../assets/icons/share_icon.svg';
import {
  useFavourites,
  isFlashFavorite,
} from '../../contexts/FavouriteContext';

const FlashFullscreenModal = ({ flash, onClose }) => {
  const { favouriteFlashs, toggleFlash } = useFavourites();

  if (!flash) return null;

  const isFavorite = isFlashFavorite(favouriteFlashs, flash.id);

  const handleToggleFavorite = () => {
    toggleFlash(flash.id, !isFavorite);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col pb-16">
      {/* Header */}
      <div className=" bg-black absolute top-0 left-0 right-0 px-6 py-4 flex justify-between items-center text-white text-sm z-10">
        <button
          onClick={onClose}
          className="flex items-center gap-[0.38rem] hover:underline"
        >
          <img src={closeIcon} alt="close" className="w-3" />
          Fermer
        </button>

        <div className="flex gap-4">
          <button className="flex items-center gap-[0.38rem] hover:underline">
            <img src={shareIcon} alt="Partager" className="w-3" />
            <p className="underline underline-offset-1">Partager</p>
          </button>

          <button
            onClick={handleToggleFavorite}
            className="flex items-center gap-[0.38rem] hover:underline"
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

            <p className="underline underline-offset-1">Enregistrer</p>
          </button>
        </div>
      </div>

      {/* Fullscreen image */}
      <img
        src={flash.image}
        alt="Flash sélectionné"
        className="w-full h-full object-contain my-9"
      />
    </div>
  );
};

export default FlashFullscreenModal;
