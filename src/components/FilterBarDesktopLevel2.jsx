import { useRef, useEffect, useState } from 'react';
import WhoFilterFinal from './filters/WhoFilterFinal';
import WhereFilterFinal from './filters/WhereFilterFinal';
import WhenFilterFinal from './filters/WhenFilterFinal';
import StylesFilterFinal from './filters/StylesFilterFinal';
import WhatFilterFinal from './filters/WhatFilterFinal';
import { useFilters } from '../contexts/FiltersContext';

const FilterBarDesktopLevel2 = ({ active, stateLevel }) => {
  const filterBarRef = useRef(null);
  const { filters, updateFilter, setType } = useFilters();
  const [selectedFilter, setSelectedFilter] = useState('');

  useEffect(() => {
    if (active && active !== filters.type) {
      setType(active);
    }
  }, [active]);

  // Largeur des champs par type actif
  const activeClass =
    active === 'artistes'
      ? 'w-1/4'
      : active === 'flashs'
      ? 'w-1/3'
      : active === 'tatouages'
      ? 'w-1/2'
      : '';

  // Hauteur des séparateurs pour le niveau 2
  const separatorHeight = 'h-[1.5rem]';

  return (
    <div
      ref={filterBarRef}
      className={`flex w-full h-[2.875rem]
        ${
          active === 'artistes'
            ? 'mx-5 max-w-[36rem]'
            : active === 'flashs'
            ? 'mx-5 max-w-[32rem]'
            : active === 'tatouages'
            ? 'mx-5 max-w-[28rem]'
            : 'mx-5 max-w-[36rem]'
        }
        rounded-full border border-[#303030] bg-[#1A1A1A] items-center`}
    >

        
      {/* Filtres Who / What */}
      {active !== 'flashs' && active !== 'tatouages' && (
        <div className={`relative ${activeClass}`}>
          <WhoFilterFinal
            stateLevel={stateLevel}
            setSelectedFilter={setSelectedFilter}
            selectedFilter={selectedFilter}
            onChange={(value) => updateFilter('who', value)}
          />
        </div>
      )}

      {(active === 'flashs' || active === 'tatouages') && (
        <div className={`relative ${activeClass}`}>
          <WhatFilterFinal
            stateLevel={stateLevel}
            setSelectedFilter={setSelectedFilter}
            selectedFilter={selectedFilter}
            onChange={(value) => updateFilter('what', value)}
          />
        </div>
      )}

      {/* Séparateur après Who / What */}
      {!(
        selectedFilter === 'who' ||
        selectedFilter === 'where' ||
        selectedFilter === 'what'
      ) && <div className={`w-px ${separatorHeight} bg-[#303030]`} />}

      {/* Filtre Where */}
      {active !== 'tatouages' && (
        <div className={`relative ${activeClass}`}>
          <WhereFilterFinal
            stateLevel={stateLevel}
            setSelectedFilter={setSelectedFilter}
            selectedFilter={selectedFilter}
            onChange={(value) => updateFilter('where', value)}
          />
        </div>
      )}

      {/* Séparateur après Where */}
      {!(selectedFilter === 'where' || selectedFilter === 'when') && (
        <div className={`w-px ${separatorHeight} bg-[#303030]`} />
      )}

      {/* Filtre When */}
      {active !== 'flashs' && active !== 'tatouages' && (
        <div className={`relative ${activeClass}`}>
          <WhenFilterFinal
            stateLevel={stateLevel}
            setSelectedFilter={setSelectedFilter}
            selectedFilter={selectedFilter}
            onChange={(value) => updateFilter('when', value)}
          />
        </div>
      )}

      {/* Séparateur dynamique */}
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

      {/* Filtre Styles */}
      <div className={`relative ${activeClass}`}>
        <StylesFilterFinal
          stateLevel={stateLevel}
          setSelectedFilter={setSelectedFilter}
          selectedFilter={selectedFilter}
          onChange={(value) => updateFilter('styles', value)}
        />
      </div>
    </div>
  );
};

export default FilterBarDesktopLevel2;
