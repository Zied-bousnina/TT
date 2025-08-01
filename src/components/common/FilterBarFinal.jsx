import { useState, useEffect, useRef } from 'react';
import whiteSearchIcon from '../../assets/icons/white_serch_icon.svg';
import WhoFilterFinal from '../filters/WhoFilterFinal';
import WhereFilterFinal from '../filters/WhereFilterFinal';
import WhenFilterFinal from '../filters/WhenFilterFinal';
import StylesFilterFinal from '../filters/StylesFilterFinal';
import WhatFilterFinal from '../filters/WhatFilterFinal';
import { useFilters } from '../../contexts/FiltersContext';

const FilterBarFinal = ({
  showMobileFilters,
  setShowMobileFilters,
  setStateLevel,
  stateLevel,
  showMobileMenu,
  setShowMobileMenu,
  setLastLevelState,
  active,
}) => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 744);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterBarRef = useRef(null);
  const { filters, updateFilter, setType } = useFilters();

  useEffect(() => {
    if (active && active !== filters.type) {
      setType(active);
    }
  }, [active]);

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
    const handleClickOutside = (e) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target)) {
        setSelectedFilter('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showMobileMenu]);

  const separatorHeight = stateLevel === 2 ? 'h-[1.5rem]' : 'h-10';

  const activeClass =
    active === 'artistes'
      ? 'w-1/4'
      : active === 'flashs'
        ? 'w-1/3'
        : active === 'tatouages'
          ? 'w-1/2'
          : '';

  return (
    <>
      {/* 🖥️ Desktop */}
      {isDesktop && (
        <>
          <div
            ref={filterBarRef}
            className={`flex w-full
  ${stateLevel === 2 ? 'h-[2.875rem]' : 'h-[4.125rem]'}
  ${
    stateLevel === 2
      ? active === 'artistes'
        ? 'mx-5 max-w-[36rem]'
        : active === 'flashs'
          ? 'mx-5 max-w-[32rem]'
          : active === 'tatouages'
            ? 'mx-5 max-w-[28rem]'
            : 'mx-5 max-w-[36rem]'
      : active === 'artistes'
        ? 'mx-auto max-w-[53.125rem]'
        : active === 'flashs'
          ? 'mx-auto max-w-[46rem]'
          : active === 'tatouages'
            ? 'mx-auto max-w-[38rem]'
            : 'mx-auto max-w-[53.125rem]'
  }
  rounded-full border border-[#303030] bg-[#1A1A1A] items-center`}
          >
            {active !== 'flashs' && active !== 'tatouages' && (
              <div className={`relative ${activeClass}`}>
                <WhoFilterFinal
                  stateLevel={stateLevel}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                  onChange={(value) => updateFilter('who', value)}
                  active={active}
                />
              </div>
            )}

            {(active === 'flashs' || active === 'tatouages') && (
              <div className={`relative ${activeClass}`}>
                <WhatFilterFinal
                  stateLevel={stateLevel}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                  onChange={(value) => updateFilter('what', value)} // ✅ depuis 
                  active={active}
                />
              </div>
            )}

            {!(
              selectedFilter === 'who' ||
              selectedFilter === 'where' ||
              selectedFilter === 'what'
            ) && <div className={`w-px ${separatorHeight} bg-[#303030]`} />}

            {active !== 'tatouages' && (
              <div className={`relative ${activeClass}`}>
                <WhereFilterFinal
                  stateLevel={stateLevel}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                  onChange={(value) => updateFilter('where', value)} // ✅ depuis useFilters
                />
              </div>
            )}

            {!(selectedFilter === 'where' || selectedFilter === 'when') && (
              <div className={`w-px ${separatorHeight} bg-[#303030]`} />
            )}
            {active !== 'flashs' && active !== 'tatouages' && (
              <div className={`relative ${activeClass}`}>
                <WhenFilterFinal
                  stateLevel={stateLevel}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                  onChange={(value) => updateFilter('when', value)} // ✅ Context update
                />
              </div>
            )}
            {(() => {
              const isWhen = selectedFilter === 'when';
              const isStyles = selectedFilter === 'styles';
              const isWhat = selectedFilter === 'what';
              const isTatouages = active === 'tatouages';

              const shouldHideSeparator =
                isWhen || isStyles || (isTatouages && (isStyles || isWhat));

              return !shouldHideSeparator ? (
                <div className={`w-px ${separatorHeight} bg-[#303030]`} />
              ) : null;
            })()}

            <div className={`relative ${activeClass}`}>
              <StylesFilterFinal
                stateLevel={stateLevel}
                setSelectedFilter={setSelectedFilter}
                selectedFilter={selectedFilter}
                onChange={(value) => updateFilter('styles', value)} // ✅
              />
            </div>
          </div>
        </>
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

export default FilterBarFinal;
