import React, { useRef, useEffect, useState } from 'react';
import unlikedCard from '../assets/icons/like_card_heart_icon.svg';
import starIcon from '../assets/icons/star_card_icon.svg';
import caledarIcon from '../assets/icons/calendar_card_icon.svg';
import { useFavourites, isArtisteFavorite } from '../contexts/FavouriteContext';

const Badge = ({ icon, text }) => (
  <div className="absolute top-4 left-4 bg-soft_black text-white text-xs font-normal px-2.5 py-1.5 rounded-full z-20 flex items-center gap-1">
    <span>{icon}</span> {text}
  </div>
);

const ArtistCard = ({ artist }) => {
  const [visibleCount, setVisibleCount] = useState(artist.tags.length);
  const tagsWrapperRef = useRef(null);
  const tagRefs = useRef([]);

  useEffect(() => {
    const updateVisibleTags = () => {
      const wrapperWidth = tagsWrapperRef.current?.offsetWidth || 0;
      let total = 0;
      let count = 0;

      for (let i = 0; i < artist.tags.length; i++) {
        const tagWidth = tagRefs.current[i]?.offsetWidth || 0;
        if (total + tagWidth > wrapperWidth) break;
        total += tagWidth + 4; // Add small gap
        count++;
      }

      setVisibleCount(count);
    };

    const timeout = setTimeout(updateVisibleTags, 0); // Ensure tags are measured after render

    const resizeObserver = new ResizeObserver(() => {
      updateVisibleTags();
    });

    if (tagsWrapperRef.current) resizeObserver.observe(tagsWrapperRef.current);
    window.addEventListener('resize', updateVisibleTags);

    return () => {
      clearTimeout(timeout);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateVisibleTags);
    };
  }, [artist.tags]);

  const hiddenCount = artist.tags.length - visibleCount;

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

  return (
    <div
      className="relative w-full h-full rounded-[1.25rem] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.12)] 
         bg-center bg-no-repeat bg-cover text-white"
      style={{
        backgroundImage: `url(${artist.image})`,
        backgroundColor: 'lightgray',
        backgroundPosition: '50%',
      }}
    >
      {getBadge()}

      <button className="absolute top-2 right-2 p-1.5 rounded-full z-20 text-white">
        <img src={unlikedCard} alt="Favori" className="w-10" />
      </button>

      <div className="absolute bottom-0 w-full p-6 z-20">
        <h3 className="text-sm font-semibold">{artist.name}</h3>
        <p className="text-xs text-gray-300">{artist.location}</p>

        <div className="flex items-center gap-2 text-xs text-gray-200 mt-1">
          <div className="flex items-center gap-1">
            <img src={starIcon} alt="" />
            <span className="text-md font-semibold">{artist.rating}</span>
            <span className="text-gray-300">({artist.reviewsCount})</span>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <img src={caledarIcon} alt="" />
            <span className="text-md font-semibold">Next Availability</span>
          </div>
        </div>

        {/* Tags */}
        <div
          ref={tagsWrapperRef}
          className="flex gap-1 mt-2 overflow-hidden flex-nowrap"
        >
          {artist.tags.map((tag, index) => (
            <span
              key={index}
              ref={(el) => (tagRefs.current[index] = el)}
              className={`bg-grey30/40 text-xs px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0 ${
                index >= visibleCount ? 'hidden' : ''
              }`}
            >
              {tag}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="bg-grey30/40 text-xs px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
              +{hiddenCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArtistCard;
