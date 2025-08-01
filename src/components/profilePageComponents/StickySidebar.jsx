import React from 'react';
import whiteStar from '../../assets/icons/rating_start_grey.svg';
import calendarIcon from '../../assets/icons/calendar_greys.svg';
import shareIcon from '../../assets/icons/share_icon.svg';
import projectsGreyIcon from '../../assets/icons/projects_grey_icon.svg';

import fireIcon from '../../assets/appleEmoji/fire.png';
import militaryIcon from '../../assets/appleEmoji/milittary.png';
import lgptIcon from '../../assets/appleEmoji/lgptq.png';
import handicapIcon from '../../assets/appleEmoji/handicap.png';
import veganIcon from '../../assets/appleEmoji/vegan.png';

import {
  useFavourites,
  isArtisteFavorite,
} from '../../contexts/FavouriteContext';
import { useAuth } from '../../contexts/AuthContext';

const getTagIcon = (tag) => {
  switch (tag) {
    case 'Populaire':
      return fireIcon;
    case 'Artiste expert':
      return militaryIcon;
    case 'LGBTQ+ friendly':
      return lgptIcon;
    case 'Studio accessible':
      return handicapIcon;
    case 'Encre vegan':
      return veganIcon;
    default:
      return null;
  }
};

const renderHeartIcon = (filled = false) =>
  filled ? (
    <svg width="28" height="26" viewBox="0 0 44 42" fill="none">
      <path
        d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
        fill="#EF4961"
        stroke="#EF4961"
        strokeWidth="2"
      />
    </svg>
  ) : (
    <svg width="28" height="26" viewBox="0 0 44 42" fill="none">
      <path
        d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
        fill="black"
        fillOpacity="0.5"
        stroke="#F2F2F2"
        strokeWidth="2"
      />
    </svg>
  );

const StickySidebar = ({
  contacterButtonRef,
  setContacterModal,
  avatar,
  name,
  shopInfo,
  rate,
  avisCount,
  nextAvailibility,
  tags,
  subTags,
  id,
}) => {
  const { isAuthenticated } = useAuth();
  const { favouriteArtistes, toggleArtiste } = useFavourites();

  const isFavorite = isArtisteFavorite(favouriteArtistes, id);

  const handleToggle = () => {
    if (!isAuthenticated) return;
    toggleArtiste(id, !isFavorite);
  };

  return (
    <div className="w-[17.5rem] max-w-[17.5rem] min-w-[17.5rem]">
      <div className="sticky top-0 w-full">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 p-6 bg-[#252525] rounded-3xl">
            <div className="flex flex-row gap-3 items-center">
              <img
                src={avatar}
                alt=""
                className="w-[3.125rem] h-[3.125rem] object-cover rounded-full"
              />
              <div>
                <p className="text-[#F2F2F2] font-inter text-[1.125rem] font-bold leading-normal">
                  {name}
                </p>
                <p className="text-[rgba(242,242,242,0.5)] font-rubik text-[0.875rem] font-normal leading-normal">
                  {`${shopInfo.name}, ${shopInfo.city}`}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 w-fit">
              <div className="flex flex-row gap-[0.38rem]">
                <img src={whiteStar} alt="" />
                <p className="text-white font-inter text-[0.875rem] font-semibold leading-normal">
                  {rate}
                </p>
                <p className="text-[rgba(242,242,242,0.5)] font-inter text-[0.875rem] font-normal leading-normal">
                  ({avisCount})
                </p>
              </div>
              <div className="flex flex-row gap-[0.38rem]">
                <img src={calendarIcon} alt="" />
                <p className="text-white font-inter text-[0.875rem] font-semibold leading-normal">
                  {nextAvailibility}
                </p>
              </div>
              <div className="flex flex-row gap-[0.38rem]">
                <img src={projectsGreyIcon} alt="" />
                <p className="text-white font-inter text-[0.875rem] font-semibold leading-normal">
                  {tags[0]} · {tags[1]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-[0.38rem] gap-y-2 w-fit max-w-xs">
              {subTags.map((tag, index) => (
                <span
                  key={index}
                  className="flex items-center gap-2 px-[0.62rem] py-[0.31rem] rounded-full bg-[#393939] text-[#F2F2F2] text-[0.75rem] font-semibold font-inter text-center"
                >
                  <img src={getTagIcon(tag)} alt={tag} className="w-4 h-4" />
                  {tag}
                </span>
              ))}
            </div>

            <button
              className="text-[rgba(0,0,0,0.75)] font-inter text-base font-medium leading-normal bg-white rounded-full px-6 py-3"
              ref={contacterButtonRef}
              onClick={() =>
                setContacterModal({ open: true, closeFullScreenModal: null })
              }
            >
              Contacter
            </button>
          </div>
        </div>

        <div className="flex justify-between px-6 mt-4">
          <button className="flex items-center gap-[0.38rem] hover:underline">
            <img src={shareIcon} alt="Partager" className="w-3" />
            <p className="text-[#F2F2F2] font-inter text-base font-medium leading-normal">
              Partager
            </p>
          </button>
          <button
            className="flex items-center gap-[0.2rem] hover:underline"
            onClick={handleToggle}
          >
            {renderHeartIcon(isFavorite)}
            <p className="text-[#F2F2F2] font-inter text-base font-medium leading-normal">
              Enregistrer
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickySidebar;
