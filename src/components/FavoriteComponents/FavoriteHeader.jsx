import React, { useState, useEffect } from 'react';
import logo from '../../assets/images/logo-placeholder.svg';
import artisteIcon from '../../assets/icons/articles.svg';
import flashIcon from '../../assets/icons/flashs.svg';
import tatouagesIcon from '../../assets/icons/tatouages.svg';
import { useNavigate } from 'react-router-dom';
import menu from '../../assets/icons/filter_menu_icon.svg';
import HeaderSectionMenu from '../HeaderSectionMenu';
import { useAuth } from '../../contexts/AuthContext';
import closeIcon from '../../assets/icons/Icon_close.svg';
import backIcon from '../../assets/icons/back_arrow_icon.svg';
import MobileFiltersMenu from './MobileFilterMenu';

const FavoriteHeader = ({
  selectedItem,
  setSelectedItem,
  showMobileMenu,
  setShowMobileMenu,
  filters,
  setFilters,
  favoritesList,
}) => {
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const { isAuthenticated } = useAuth();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [expandedSection, setExpandedSection] = useState(null);
  const [tempArtistName, setTempArtistName] = useState(filters.artistName);
  const [tempKeyword, setTempKeyword] = useState(filters.keyword);

  const isMobile = windowWidth <= 744;
  const isUnderMobile = windowWidth <= 550;
  const [filteredCount, setFilteredCount] = useState(0);
  const [itemLabel, setItemLabel] = useState('');

  const ALL_TAGS = [
    'Fine Line',
    'Old School',
    'Réaliste',
    'Dot',
    'Tribal',
    'Ornamental',
    'Black & Grey',
    'Minimaliste',
    'Lettrage',
  ];

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      type: selectedItem,
    }));
  }, [selectedItem]);

  const navItems = [
    { key: 'artist', label: 'Artistes', icon: artisteIcon, goto: 'artistes' },
    { key: 'flash', label: 'Flashs', icon: flashIcon, goto: 'flashs' },
    {
      key: 'tattoo',
      label: 'Tatouages',
      icon: tatouagesIcon,
      goto: 'tatouages',
    },
  ];

  const toggleStyle = (style, selectedItem) => {
    const alreadySelected = filters.styles.includes(style);
    const updatedStyles = alreadySelected
      ? filters.styles.filter((s) => s !== style)
      : [...filters.styles, style];

    setFilters({
      ...filters,
      styles: updatedStyles,
      type: selectedItem,
    });
  };

  const clearAllStyles = () => {
    setFilters({
      ...filters,
      styles: [],
      type: selectedItem,
    });
  };

  useEffect(() => {
    const count = favoritesList.filter((item) => {
      if (item.type !== filters.type) return false;

      if (filters.type === 'artist') {
        const nameMatch = filters.artistName
          ? item.name.toLowerCase().includes(filters.artistName.toLowerCase())
          : true;
        const locationMatch = filters.location
          ? item.location.toLowerCase() === filters.location.toLowerCase()
          : true;
        const stylesMatch =
          filters.styles.length > 0
            ? filters.styles.some((style) => item.tags?.includes(style))
            : true;
        return nameMatch && locationMatch && stylesMatch;
      }

      if (filters.type === 'flash' || filters.type === 'tattoo') {
        const keywordMatch = filters.keyword
          ? Object.values(item)
              .filter((val) => typeof val === 'string')
              .some((val) =>
                val.toLowerCase().includes(filters.keyword.toLowerCase())
              )
          : true;
        const locationMatch = filters.location
          ? item.location.toLowerCase() === filters.location.toLowerCase()
          : true;
        const stylesMatch =
          filters.styles.length > 0
            ? filters.styles.some((style) => item.tags?.includes(style))
            : true;
        return keywordMatch && locationMatch && stylesMatch;
      }

      return true;
    });

    setFilteredCount(count.length);
    setItemLabel(
      filters.type === 'artist'
        ? 'artistes'
        : filters.type === 'tattoo'
          ? 'tatouages'
          : 'flashs'
    );
  }, [filters, favoritesList]);

  const isFiltersEmpty = () => {
    return (
      filters.artistName === '' &&
      filters.keyword === '' &&
      filters.location === '' &&
      filters.date === '' &&
      filters.styles.length === 0
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black flex items-center justify-between px-4 sm:px-8 shadow-md w-full border-b border-b-[#444444] h-[88px]">
      {/* Logo desktop */}
      {!isMobile && (
        <div className="flex items-center pr-10 py-[1.3rem]">
          <button onClick={() => navigate('/')} className="focus:outline-none">
        <img src={logo} alt="logo" className="w-10" />
      </button>
        </div>
      )}

      {/* Centre : Items OU titre résumé sur mobile quand filtres vides */}
      {isMobile && !isFiltersEmpty() && !showMobileMenu ? (
        <div className="w-full  text-white px-2 py-3 flex items-center gap-3">
          {/* Back Button à gauche */}
          <button
            onClick={() => setShowMobileMenu(true)}
            className="text-white text-sm px-2 whitespace-nowrap"
          >
            <img src={backIcon} />
          </button>

          {/* Détails du filtre prenant le reste de l’espace */}
          <div className="flex-1 flex flex-col text-center bg-[#1A1A1A] gap-2 rounded-full py-2">
            <p className="font-semibold text-sm">
              {filters.location || 'Partout'} ·{' '}
              {selectedItem === 'artist'
                ? 'Artistes'
                : selectedItem === 'flash'
                  ? 'Flashs'
                  : 'Tatouages'}
            </p>
            <p className="text-xs text-[#B0B0B0]">
              {filters.date || 'Tous'} ·{' '}
              {filters.sortBy === 'popular'
                ? 'Popularité'
                : filters.sortBy === 'recent'
                  ? 'Récents'
                  : 'Non trié'}
            </p>
          </div>
        </div>
      ) : (
        <>
          <ul className="flex items-center gap-8 text-sm text-white font-medium py-[1.3rem] mx-auto">
            {navItems.map(({ key, label, icon, goto }) => {
              const isSelected = selectedItem === key;
              return (
                <li
                  key={key}
                  className={`group flex ${isUnderMobile ? 'flex-col gap-1' : 'flex-row gap-2'} items-center cursor-pointer pb-2 ${isSelected ? 'border-b-2 border-white' : 'border-b-2 border-transparent'}`}
                  onClick={() => {
                    setSelectedItem(key);
                    if (!isMobile) {
                      navigate(`/?goto=${goto}`);
                    }
                  }}
                >
                  <img
                    src={icon}
                    alt={label}
                    className="w-7 group-hover:scale-110 transition"
                  />
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
          {/* Bouton droite */}
          <div className="relative flex items-center gap-4">
            {!isMobile ? (
              <HeaderSectionMenu
                showUserMenu={showUserMenu}
                setShowUserMenu={setShowUserMenu}
                showLogin={showLogin}
                setShowLogin={setShowLogin}
                showRegister={showRegister}
                setShowRegister={setShowRegister}
              />
            ) : isAuthenticated || !isAuthenticated ? (
              <button
                className="rounded-full bg-[#1A1A1A] p-3"
                onClick={() => {
                  setShowMobileMenu((prev) => !prev);
                  setFilters({
                    artistName: '',
                    keyword: '',
                    location: '',
                    date: '',
                    styles: [],
                    type: selectedItem,
                  });
                  setExpandedSection(null);
                }}
              >
                <img
                  src={showMobileMenu ? closeIcon : menu}
                  alt="Menu"
                  className="w-4"
                />
              </button>
            ) : null}
          </div>
        </>
      )}

      <MobileFiltersMenu
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
        filters={filters}
        setFilters={setFilters}
        selectedItem={selectedItem}
        expandedSection={expandedSection}
        setExpandedSection={setExpandedSection}
        toggleStyle={toggleStyle}
        tempArtistName={tempArtistName}
        setTempArtistName={setTempArtistName}
        tempKeyword={tempKeyword}
        setTempKeyword={setTempKeyword}
        filteredCount={filteredCount}
        itemLabel={itemLabel}
        ALL_TAGS={ALL_TAGS}
      />
    </header>
  );
};

export default FavoriteHeader;
