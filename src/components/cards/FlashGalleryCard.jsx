import React from 'react';
import {
  useFavourites,
  isFlashFavorite,
} from '../../contexts/FavouriteContext';

const FlashGalleryCard = ({ flash, onClick }) => {
  const { favouriteFlashs, toggleFlash } = useFavourites();

  const isFavorite = isFlashFavorite(favouriteFlashs, flash.id);

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleFlash(flash.id, !isFavorite);
  };

  const renderHeartIcon = () =>
    isFavorite ? (
      <svg width="44" height="42" viewBox="0 0 44 42" fill="none">
        <path
          d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
          fill="#EF4961"
          stroke="#EF4961"
          strokeWidth="2"
        />
      </svg>
    ) : (
      <svg width="44" height="42" viewBox="0 0 44 42" fill="none">
        <path
          d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
          fill="black"
          fillOpacity="0.5"
          stroke="#F2F2F2"
          strokeWidth="2"
        />
      </svg>
    );

  return (
    <div
      className="relative rounded-xl overflow-hidden cursor-pointer transition-all duration-300 w-full aspect-square"
      onClick={onClick}
    >
      <img
        src={flash.image}
        alt={`Tatouage ${flash.id}`}
        className="w-full h-full object-cover"
      />

      {/* Bouton favori avec même style que FlashCard */}
      <button
        className="absolute top-2 right-2 p-1.5 rounded-full z-20 text-white"
        onClick={handleToggleFavorite}
      >
        {renderHeartIcon()}
      </button>
    </div>
  );
};

export default FlashGalleryCard;
