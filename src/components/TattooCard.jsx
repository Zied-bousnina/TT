import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useColor } from 'color-thief-react';
import {
  IoIosArrowDroprightCircle,
  IoIosArrowDropleftCircle,
} from 'react-icons/io';
import { useFavourites, isArtisteFavorite } from '../contexts/FavouriteContext';
import { useAuth } from '../contexts/AuthContext';
import starIcon from '../assets/icons/rating_start_icon.svg';
import caledarIcon from '../assets/icons/calendar_card_icon.svg';

const Badge = ({ icon, text }) => (
  <div className="absolute top-4 left-4 bg-black text-white text-xs font-normal px-2.5 py-1.5 rounded-full z-20 flex items-center gap-1">
    <span>{icon}</span> {text}
  </div>
);

const TattooCard = ({ artist, preview = false, removeFromFavorites, onRequireAuth }) => {

  console.log("Hello :", artist);
  
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pendingAction, setPendingAction] = useState(null);

  const { favouriteArtistes, toggleArtiste, favouritesReady } = useFavourites();
  const { isAuthenticated } = useAuth();

  const imageToShow = preview ? artist.images[currentIndex] : artist.images[0];

  const { data: dominantColor = [169, 136, 118] } = useColor(imageToShow, 'rgbArray', {
    crossOrigin: 'anonymous',
    quality: 10,
  });

  useEffect(() => {
    if (isAuthenticated && pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  }, [isAuthenticated, pendingAction]);

  if (!favouritesReady) return null;

  const isFavorite = isArtisteFavorite(favouriteArtistes, artist.id);

  const handleSlide = (direction) => {
    setCurrentIndex((prev) =>
      direction === 'right'
        ? (prev + 1) % artist.images.length
        : (prev - 1 + artist.images.length) % artist.images.length
    );
  };

  const handleClick = () => {
    navigate(`/artistpage/${artist.user_name}`);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      setPendingAction(() => () => {
        toggleArtiste(artist.id, !isFavorite);
      });

      if (typeof onRequireAuth === 'function') {
        onRequireAuth({ id: artist.id });
      }
      return;
    }

    toggleArtiste(artist.id, !isFavorite);

    if (isFavorite && typeof removeFromFavorites === 'function') {
      removeFromFavorites(artist.id, 'artist');
    }
  };

  const getBadge = () => {
    switch (artist.badge) {
      case 'new':
        return <Badge icon="😎" text="Nouveau" />;
      case 'populaire':
        return <Badge icon="🔥" text="Populaire" />;
      case 'coup_de_coeur':
        return <Badge icon="❤️" text="Coup de cœur" />;
      default:
        return null;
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
      className="relative rounded-2xl overflow-hidden shadow-lg text-white group select-none w-full aspect-[307.2/384]"
      onClick={handleClick}
    >
      {/* Image(s) */}
      <div className="relative w-full h-full">
        {preview ? (
          <div
            className="absolute inset-0 z-0 flex transition-transform duration-500 ease-in-out"
            style={{
              width: `${artist.images.length * 100}%`,
              transform: `translateX(-${(currentIndex / artist.images.length) * 100}%)`,
            }}
          >
            {artist.images.map((img, idx) => (
              <div
                key={idx}
                className="h-full flex-shrink-0"
                style={{ width: `${100 / artist.images.length}%` }}
              >
                <img
                  src={img}
                  crossOrigin="anonymous"
                  alt={`Image ${idx}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <img
            src={artist.images[0]}
            crossOrigin="anonymous"
            alt="Tattoo Preview"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        )}

        {/* Arrows */}
        {preview && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSlide('left');
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition duration-500"
            >
              <IoIosArrowDropleftCircle className="text-white/40 text-3xl" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSlide('right');
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition duration-500"
            >
              <IoIosArrowDroprightCircle className="text-white/40 text-3xl" />
            </button>
          </>
        )}
      </div>

      {/* Badge */}
      {getBadge()}

      {/* Coeur favori */}
      <button
        className="absolute top-2 right-2 p-1.5 rounded-full z-20 text-white"
        onClick={handleToggleFavorite}
      >
        {renderHeartIcon()}
      </button>

      {/* Infos artiste */}
      <div
        className="absolute bottom-0 w-full z-20 p-6 flex flex-col gap-2"
        style={{
          background: `
            linear-gradient(to bottom, rgba(${dominantColor.join(',')}, 0) 0.29%, rgba(${dominantColor.join(',')}, 0.4) 100%),
            linear-gradient(to bottom, rgba(0, 0, 0, 0) 0.29%, rgba(0, 0, 0, 0.45) 100%)
          `,
        }}
      >
        <div
          className="absolute inset-0 z-[-1] rounded-xl"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitMaskImage: 'linear-gradient(to top, black 70%, transparent)',
            maskImage: 'linear-gradient(to top, black 70%, transparent)',
          }}
        />

        {preview && (
          <div className="flex justify-center gap-1 mb-2">
            {artist.images.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  idx === currentIndex ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-[0.38rem]">
            <p className="text-[1.125rem] font-bold leading-none">{artist.name}</p>
            <p className="text-[0.875rem] font-normal leading-none text-white/80">
              {artist.location}
            </p>
          </div>

          <div className="flex items-center gap-[1.12rem] text-xs text-gray-200">
            <div className="flex items-center gap-1">
              <img src={starIcon} alt="star" className="w-4" />
              <span className="text-[0.875rem] font-semibold">{artist.rating}</span>
            </div>
            <div className="flex items-center gap-[0.38rem]">
              <img src={caledarIcon} alt="calendar" className="w-4" />
              <span className="text-[0.875rem] font-semibold">{artist.disponibilite}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TattooCard;
