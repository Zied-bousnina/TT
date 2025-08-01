import React, { useEffect, useState, useRef } from 'react';

import logo from '../assets/images/logo-placeholder.svg';
import artistes from '../assets/icons/articles.svg';
import flashs from '../assets/icons/flashs.svg';
import tatouages from '../assets/icons/tatouages.svg';
import closeIcon from '../assets/icons/Icon_close.svg';
import HeaderSectionMenu from './HeaderSectionMenu';
import { useAuth } from '../contexts/AuthContext';
import FilterBarFinal from './common/FilterBarFinal';
import { useFilters } from '../contexts/FiltersContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = ({
  onHeightChange,
  headerHeight,
  showMobileMenu,
  setShowMobileMenu,
  active,
  setActive,
  showMobileFilters,
  setShowMobileFilters,
}) => {
  const [stateLevel, setStateLevel] = useState(1);
  const headerRef = useRef(null);
  const [lastLevelState, setLastLevelState] = useState(2);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 744);
  const navigate = useNavigate();
  const location = useLocation();

  // Detect screen resize and scroll
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 744);
      const isScrolled = window.scrollY > 1;

      if (window.innerWidth > 744 && !isScrolled) {
        setStateLevel(1);
      } else if (window.innerWidth > 744 && isScrolled) {
        setStateLevel(2);
      } else if (window.innerWidth <= 744 && !isScrolled) {
        setStateLevel(3);
      } else if (window.innerWidth <= 744 && isScrolled) {
        setStateLevel(4);
      }
    };

    window.addEventListener('scroll', handleResize);
    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('scroll', handleResize);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.location.reload(); // force le rechargement si on est déjà sur /
    } else {
      navigate('/'); // sinon navigue vers /
    }
  };

  // Send header height to parent
  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        const height = headerRef.current.getBoundingClientRect().height;
        onHeightChange(height);
      }
    };

    const observer = new MutationObserver(updateHeight);
    if (headerRef.current) {
      observer.observe(headerRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
      });
    }

    window.addEventListener('resize', updateHeight);
    updateHeight();

    return () => {
      window.removeEventListener('resize', updateHeight);
      observer.disconnect();
    };
  }, [onHeightChange]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-30 bg-black flex ${
          isDesktop
            ? 'flex-col'
            : showMobileFilters
              ? 'flex-col'
              : 'flex-col-reverse'
        } pt-8 h-auto px-4`}
      >
        <div className={`flex justify-between items-center h-auto px-8 w-full`}>
          {isDesktop && (
            <img
              src={logo}
              alt="Logo"
              className="w-10 cursor-pointer"
              onClick={handleLogoClick}
            />
          )}

          {/* Logo */}

          {(stateLevel === 1 || stateLevel === 3) && (
            <>
              <ul
                className={`flex flex-wrap justify-between ${
                  isDesktop ? 'justify-center gap-12' : 'w-full gap-2'
                } items-center text-lg font-medium text-white z-50 mb-3`}
              >
                {['artistes', 'flashs', 'tatouages'].map((item) => (
                  <li
                    key={item}
                    className={`flex ${
                      isDesktop ? 'flex-row' : 'flex-col'
                    } items-center gap-2 hover:cursor-pointer pb-3 transition-all duration-200 ${
                      active === item
                        ? 'border-b-2 border-white'
                        : 'border-b-2 border-transparent'
                    }`}
                    onClick={() => {
                      setActive(item);

                      const params = new URLSearchParams();
                      params.set('type', item);

                      // Si on n’est pas sur /recherche, on y va avec le type en paramètre
                      if (!location.pathname.includes('/')) {
                        navigate(`/?${params.toString()}`);
                      } else {
                        // Si déjà sur /recherche, met à jour l'URL proprement
                        navigate(`/?${params.toString()}`);
                      }
                    }}
                  >
                    <img
                      src={
                        item === 'artistes'
                          ? artistes
                          : item === 'flashs'
                            ? flashs
                            : tatouages
                      }
                      alt={item}
                    />
                    <a className="text-white text-sm capitalize">{item}</a>
                  </li>
                ))}
              </ul>
            </>
          )}

          {stateLevel === 4 && (
            <ul className="flex flex-wrap justify-between w-full items-center gap-6 text-lg font-medium text-white z-50 mb-3">
              {['artistes', 'flashs', 'tatouages'].map((item) => (
                <li
                  key={item}
                  className={`flex ${
                    isDesktop ? 'flex-row' : 'flex-col'
                  } items-center gap-2 hover:cursor-pointer pb-3 transition-all duration-200 ${
                    active === item
                      ? 'border-b-2 border-white'
                      : 'border-b-2 border-transparent'
                  }`}
                  onClick={() => setActive(item)}
                >
                  <a className="text-white text-sm capitalize">{item}</a>
                </li>
              ))}
            </ul>
          )}

          {stateLevel === 2 && (
            <FilterBarFinal
              showMobileFilters={showMobileFilters}
              setShowMobileFilters={setShowMobileFilters}
              setStateLevel={setStateLevel}
              stateLevel={stateLevel}
              headerHeight={headerHeight}
              showMobileMenu={showMobileMenu}
              setShowMobileMenu={setShowMobileMenu}
              lastLevelState={lastLevelState}
              setLastLevelState={setLastLevelState}
              active={active}
            />
          )}

          {/* Hide HeaderSectionMenu on mobile */}
          {isDesktop && <HeaderSectionMenu />}

          {showMobileFilters && (
            <div className="ml-8 flex justify-center">
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  setShowMobileFilters(false);
                  setStateLevel(lastLevelState);
                }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-grey85 text-black shadow-md hover:scale-105 transition"
              >
                <img src={closeIcon} alt="" />
              </button>
            </div>
          )}
        </div>

        <div className="py-4 transition-opacity duration-500 ease-in-out">
          {(stateLevel === 1 || stateLevel === 3 || stateLevel === 4) && (
            <FilterBarFinal
              showMobileFilters={showMobileFilters}
              setShowMobileFilters={setShowMobileFilters}
              setStateLevel={setStateLevel}
              stateLevel={stateLevel}
              showMobileMenu={showMobileMenu}
              setShowMobileMenu={setShowMobileMenu}
              lastLevelState={lastLevelState}
              setLastLevelState={setLastLevelState}
              active={active}
            />
          )}
        </div>
      </header>

      {/* ✅ Overlay rouge plein écran sous le header */}
    </>
  );
};

export default Header;
