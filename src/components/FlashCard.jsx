import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  useFavourites,
  isFlashFavorite,
  isTatouageFavorite,
} from '../contexts/FavouriteContext';

const FlashCard = ({
  flash,
  reserverFlash,
  removeFromFavorites,
  onClick,
  onRequireAuth,
}) => {
  const { isAuthenticated } = useAuth();
  const [pendingAction, setPendingAction] = useState(null);

  const {
    favouriteFlashs,
    favouriteTatouages,
    toggleFlash,
    toggleTatouage,
  } = useFavourites();

  useEffect(() => {
    if (isAuthenticated && pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  }, [isAuthenticated, pendingAction]);

  if (!flash) return null;

  const isFavorite =
    flash.type === 'flash' || flash.type === 'flashs'
      ? isFlashFavorite(favouriteFlashs, flash.id)
      : isTatouageFavorite(favouriteTatouages, flash.id);

  const handleClick = () => {
    if (flash.type === 'flash' || flash.type === 'flashs') {
  if (typeof reserverFlash === 'function') {
    reserverFlash(flash);
    return;
  }
}
 else if (typeof onClick === 'function') {
      onClick();
    }
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      // ✅ Action à faire après login : toggle le bon type
      setPendingAction(() => () => {
        if (flash.type === 'flash') {
          toggleFlash(flash.id, true);
        } else {
          toggleTatouage(flash.id, true);
        }
      });

      if (typeof onRequireAuth === 'function') {
        onRequireAuth({ id: flash.id });
      }

      return;
    }

    if (flash.type === 'flash' || flash.type === 'flashs') {
      toggleFlash(flash.id, !isFavorite);
    } else {
      toggleTatouage(flash.id, !isFavorite);
    }

    if (isFavorite && typeof removeFromFavorites === 'function') {
      removeFromFavorites(flash.id, flash.type);
    }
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
      className="w-full h-full relative cursor-pointer rounded-2xl overflow-hidden shadow-lg bg-black bg-cover bg-center"
      onClick={handleClick}
      style={{
        backgroundImage: `url(${flash.image})`,
      }}
    >
      {/* Dégradé bas */}
      <div
        className="absolute bottom-0 left-0 w-full z-10 pointer-events-none"
        style={{
          height: '40%',
          background:
            'linear-gradient(to top, rgba(0,0,0,0.50) 10%, transparent 100%)',
        }}
      />

      {/* Infos artiste */}
      <div className="absolute bottom-4 left-4 right-4 z-20 p-3 flex flex-col gap-[0.38rem]">
        <p
          className="text-white text-[1.125rem] font-bold leading-none"
          style={{ textShadow: '0px 0px 4px rgba(0, 0, 0, 0.25)' }}
        >
          {flash.artistName}
        </p>
        <p className="text-[0.875rem] font-normal text-[#F2F2F2CC] leading-none font-inter">
          {flash.shopName}, {flash.city}
        </p>
      </div>

      {/* Bouton favori */}
      <button
        className="absolute top-2 right-2 p-1.5 rounded-full z-20 text-white"
        onClick={handleToggleFavorite}
      >
        {renderHeartIcon()}
      </button>
    </div>
  );
};

export default FlashCard;
