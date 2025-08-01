import { useState, useEffect } from 'react';
import locationIcon from '../assets/icons/location_icon.svg';
import calendarIcon from '../assets/icons/calendar_icon.svg';
import stylesIcon from '../assets/icons/styles_icon.svg';
import triIcon from '../assets/icons/tri_icon.svg';
import DateFilter from './DateFilter';
import StyleFilter from './StyleFilter';
import rightArrowButton from '../assets/icons/rightArrowButton.svg';
import whiteSearchIcon from '../assets/icons/white_serch_icon.svg';
import WhereFilter from './WhereFilter';
import WhoFilter from './WhoFilter';
import WhatFilter from './WhatFilter';
import searchIcon from '../assets/icons/white_search_icon.svg';

const FilterBar = ({
  showMobileFilters,
  setShowMobileFilters,
  setStateLevel,
  stateLevel,
  headerHeight,
  showMobileMenu,
  setShowMobileMenu,
  setLastLevelState,
  active,
}) => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 744);
  const [selectedCity, setSelectedCity] = useState('Paris');
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedDate, setSelectedDate] = useState('Peu importe');
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [selectedSort, setSelectedSort] = useState(null);
  const [expandedFilter, setExpandedFilter] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [selectedKeyWorld, setSelectedKeyWorld] = useState('');

  const stylesList = [
    'Fine Line',
    'Floral',
    'Black & Grey',
    'Lettrage',
    'Minimaliste',
    'Old School',
    'Réaliste',
    'Ornamental',
    'Tribal',
    'Dot',
    'Japonais',
  ];

  const sortOptions = ['Popularité', 'Disponibilité', 'Note'];

  const toggleFilter = (filter) => {
    setExpandedFilter((prev) => (prev === filter ? null : filter));
  };

  const handleSearch = () => {
    console.log('Recherche avec :', {
      ville: selectedCity,
      date: selectedDate,
      styles: selectedStyles,
      tri: selectedSort,
      artist: selectedArtist,
      keyWord: selectedKeyWorld,
    });
  };

  useEffect(() => {
    const handleResize = () => {
      const isNowDesktop = window.innerWidth >= 744;
      setIsDesktop(isNowDesktop);
      if (isNowDesktop) {
        setShowMobileFilters(false);
        setShowMobileMenu(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setShowMobileFilters, setShowMobileMenu]);

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showMobileMenu]);

  return (
    <>
      {/* 🖥️ Desktop */}
      {isDesktop && (
        <div className="flex bg-grey90 rounded-full items-center w-fit mx-auto text-white text-sm relative">
          {active !== 'explore' && active !== 'artistes' && (
            <WhatFilter
              selectedKeyWorld={selectedKeyWorld}
              setSelectedKeyWorld={setSelectedKeyWorld}
              stateLevel={stateLevel}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          )}

          {active !== 'flashs' && active !== 'tatouages' && (
            <WhoFilter
              selectedArtist={selectedArtist}
              setSelectedArtist={setSelectedArtist}
              stateLevel={stateLevel}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          )}

          {active !== 'flashs' && active !== 'tatouages' && (
            <WhereFilter
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              stateLevel={stateLevel}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          )}

          {active !== 'tatouages' && (
            <DateFilter
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              stateLevel={stateLevel}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          )}

          <StyleFilter
            selectedStyles={selectedStyles}
            setSelectedStyles={setSelectedStyles}
            stateLevel={stateLevel}
            active={active}
            handleSearch={handleSearch}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
          />
        </div>
      )}

      {/* 📱 Mobile */}
      {!isDesktop && (
        <div className="w-full max-w-5xl mx-auto px-4 relative">
          <button
            onClick={() => {
              setShowMobileMenu(true);
              setShowMobileFilters(true);
              setLastLevelState(stateLevel);
              setStateLevel(3);
            }}
            className={`w-full bg-grey90 text-white text-sm font-roboto py-3 px-4 rounded-full flex items-center justify-center gap-2 shadow ${
              showMobileFilters ? 'hidden' : ''
            }`}
          >
            <img
              src={whiteSearchIcon}
              alt="Rechercher"
              className="w-4 h-4 text-white"
            />
            Commencer ma recherche
          </button>
        </div>
      )}
    </>
  );
};

export default FilterBar;
