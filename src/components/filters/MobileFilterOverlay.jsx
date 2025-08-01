import React, { useState } from 'react';
import artisteIcon from '../../assets/icons/artiste_search_icon.png';
import flashIcon from '../../assets/icons/flash_search_icon.png';
import tatouageIcon from '../../assets/icons/tatouage_search_icon.png';
import closeIcon from '../../assets/icons/Icon_close.svg';
import WhoMobileFilter from './WhoMobileFilter';
import WhatMobileFilter from './WhatMobileFilter';
import WhereMobileFilter from './WhereMobileFilter';
import WhenMobileFilter from './WhenMobileFilter';
import StylesMobileFilter from './StylesMobileFilter';
import PopularityMobilFilter from './PopularityMobileFilter';

const MobileFilterOverlay = ({ onClose, active, setActive }) => {
  const headerHeight = 64;
  const footerHeight = 80;
  const [expandedFilter, setExpandedFilter] = useState(null);

  const toggleFilter = (name) => {
    setExpandedFilter((prev) => (prev === name ? null : name));
  };

  const isArtistes = active === 'artistes';
  const isFlash = active === 'flashs';
  const isTatouages = active === 'tatouages';

  return (
    <div
      className="fixed inset-0 z-50"
      style={{
        background: 'rgba(0, 0, 0, 0.80)',
        backdropFilter: 'blur(25px)',
      }}
    >
      {/* ✅ Header fixe */}
      <div
        className="fixed top-0 left-0 w-full px-6 flex items-center justify-between pt-[0.56rem] z-50 bg-transparent"
        style={{ height: `${headerHeight}px` }}
      >
        <div className="w-[2.375rem]" />
        <div className="flex flex-row gap-4">
          {[
            { key: 'artistes', label: 'Artistes', icon: artisteIcon },
            { key: 'flashs', label: 'Flashs', icon: flashIcon },
            { key: 'tatouages', label: 'Tatouages', icon: tatouageIcon },
          ].map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className="flex flex-col items-center gap-[0.38rem] focus:outline-none"
            >
              <img src={icon} alt={label} />
              <p
                className={`text-[#F2F2F2] text-center font-inter text-[0.75rem] leading-none ${
                  active === key ? 'font-semibold' : 'font-normal'
                }`}
              >
                {label}
              </p>
              <div
                className={`h-[2px] mt-[2px] ${
                  active === key ? 'bg-white' : 'bg-transparent'
                }`}
                style={{ width: '2.1875rem' }}
              />
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center"
        >
          <img src={closeIcon} alt="Fermer" className="w-4 h-4" />
        </button>
      </div>

      {/* ✅ Zone scrollable visible entre header et footer */}
      <div
        className="overflow-y-auto scrollbar-hide"
        style={{
          height: `calc(100vh - ${headerHeight + footerHeight}px)`,
          marginTop: `${headerHeight}px`,
          paddingBottom: `calc(${footerHeight}px + 25px)`,
        }}
      >
        <div className="px-6 pt-4 space-y-3">
          {isArtistes && (
            <WhoMobileFilter
              expanded={expandedFilter === 'who'}
              onToggle={() => toggleFilter('who')}
            />
          )}

          {(isFlash || isTatouages) && (
            <WhatMobileFilter
              expanded={expandedFilter === 'what'}
              onToggle={() => toggleFilter('what')}
            />
          )}

          {(isFlash || isArtistes) && (
            <WhereMobileFilter
              expanded={expandedFilter === 'where'}
              onToggle={() => toggleFilter('where')}
            />
          )}

          {isArtistes && (
            <WhenMobileFilter
              expanded={expandedFilter === 'when'}
              onToggle={() => toggleFilter('when')}
            />
          )}

          <StylesMobileFilter
            expanded={expandedFilter === 'styles'}
            onToggle={() => toggleFilter('styles')}
          />

          <PopularityMobilFilter
            expanded={expandedFilter === 'popularity'}
            onToggle={() => toggleFilter('popularity')}
          />
        </div>
      </div>

      {/* ✅ Footer fixe */}
      <div
        className="fixed bottom-0 left-0 w-full px-6 py-4 flex justify-between items-center bg-black z-50"
        style={{ height: `${footerHeight}px` }}
      >
        <button
          className="text-[0.875rem] font-semibold text-[#F2F2F2] underline underline-offset-2 font-inter"
          onClick={onClose}
        >
          Tout effacer
        </button>
        <button
          className="px-6 py-3 rounded-full text-[1rem] font-semibold text-black/75 bg-white font-inter"
          onClick={onClose}
        >
          Afficher 88 artistes
        </button>
      </div>
    </div>
  );
};

export default MobileFilterOverlay;
