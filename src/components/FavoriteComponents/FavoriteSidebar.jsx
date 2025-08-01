import React, { useState } from 'react';
import heartImage from '../../assets/images/hand_heart_icon.svg';
import arrowUpIcon from '../../assets/icons/top_arrow.svg';
import arrowDownIcon from '../../assets/icons/down_arrow.svg';
import rightArrow from '../../assets/icons/rightArrowButton.svg';
import searchIcon from '../../assets/icons/white_search_icon.svg';
import closeIcon from '../../assets/icons/Icon_close.svg';
import { useAuth } from '../../contexts/AuthContext';

const FavoriteSidebar = ({
  favoritesList = [],
  setActive,
  filters,
  setFilters,
  onClose,
}) => {
  const [openSection, setOpenSection] = useState('');
  const { isAuthenticated } = useAuth();

  const toggleStyle = (style, type) => {
    setFilters((prev) => {
      const styles = prev.styles.includes(style)
        ? prev.styles.filter((s) => s !== style)
        : [...prev.styles, style];
      return { ...prev, styles, type };
    });
  };

  const handleChange = (field, value, type = 'artist') => {
    setFilters((prev) => ({ ...prev, [field]: value, type }));
  };

  const clearField = (field, type = 'artist') => {
    setFilters((prev) => ({
      ...prev,
      [field]: field === 'styles' ? [] : '',
      type,
    }));
  };

  const renderFilters = (section) => {
    const stylesList = [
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

    const renderStyleButtons = () =>
      stylesList.map((style) => (
        <button
          key={style}
          className={`px-6 py-3 rounded-full border border-white text-white text-xs ${
            filters.styles.includes(style) ? 'bg-[#2E2E2E]' : ''
          }`}
          onClick={() => toggleStyle(style, section)}
        >
          {style}
        </button>
      ));

    switch (section) {
      case 'artist':
        return (
          <div className="space-y-6 text-sm px-6 py-6 bg-[#181818]">
            <div>
              <div className="font-semibold text-white mb-3 flex justify-between items-center text-sm">
                <span className="flex items-center gap-2">
                  <img src={searchIcon} alt="" />
                  <span>Qui ?</span>
                </span>
                <button
                  onClick={() => clearField('artistName')}
                  className="text-xs underline"
                >
                  Effacer
                </button>
              </div>
              <div className="flex items-center bg-[#444444] rounded-2xl overflow-hidden">
                <input
                  type="text"
                  value={filters.artistName}
                  onChange={(e) =>
                    handleChange('artistName', e.target.value, 'artist')
                  }
                  placeholder="Nom de ton artiste ..."
                  className="flex-1 px-4 py-2 bg-transparent text-white placeholder-[#9B9B9B] outline-none"
                />
                <button className="bg-black p-4 rounded-full m-1">
                  <img src={rightArrow} alt="" />
                </button>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-2 text-white text-sm">Où ?</div>
              <button
                className={`px-6 py-3 rounded-full border text-sm ${
                  filters.location === 'Paris'
                    ? 'bg-[#2E2E2E] border-white'
                    : 'border-white'
                }`}
                onClick={() =>
                  handleChange(
                    'location',
                    filters.location === 'Paris' ? '' : 'Paris',
                    'artist'
                  )
                }
              >
                Paris
              </button>
            </div>

            <div>
              <div className="font-semibold mb-2 text-white text-sm">
                Quand ?
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Peu importe',
                  'Aujourd’hui',
                  'Demain',
                  'Cette semaine',
                  'Ce mois',
                ].map((item) => (
                  <button
                    key={item}
                    className={`px-6 py-3 rounded-full border border-white text-xs ${
                      filters.date === item ? 'bg-[#2E2E2E]' : ''
                    }`}
                    onClick={() =>
                      handleChange(
                        'date',
                        filters.date === item ? '' : item,
                        'artist'
                      )
                    }
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-semibold flex justify-between mb-2 text-white text-sm">
                <span>Styles</span>
                <button
                  onClick={() => clearField('styles')}
                  className="text-xs underline"
                >
                  Effacer
                </button>
              </div>
              <div className="flex flex-wrap gap-2">{renderStyleButtons()}</div>
            </div>
          </div>
        );

      case 'flash':
      case 'tattoo':
        const keywordLabel =
          section === 'flash' ? 'Quoi ?' : 'Nom, élément du tatouage ...';
        return (
          <div className="space-y-6 text-sm px-6 py-6 bg-[#181818]">
            <div>
              <div className="font-semibold text-white mb-3 flex justify-between items-center text-sm">
                <span className="flex items-center gap-2">
                  <img src={searchIcon} alt="" />
                  <span>Quoi ?</span>
                </span>
                <button
                  onClick={() => clearField('keyword', section)}
                  className="text-xs underline"
                >
                  Effacer
                </button>
              </div>
              <div className="flex items-center bg-[#444444] rounded-2xl overflow-hidden">
                <input
                  type="text"
                  value={filters.keyword}
                  onChange={(e) =>
                    handleChange('keyword', e.target.value, section)
                  }
                  placeholder={keywordLabel}
                  className="flex-1 px-4 py-2 bg-transparent text-white placeholder-[#9B9B9B] outline-none"
                />
                <button className="bg-black p-4 rounded-full m-1">
                  <img src={rightArrow} alt="" />
                </button>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-2 text-white text-sm">Où ?</div>
              <button
                className={`px-6 py-3 rounded-full border text-sm ${
                  filters.location === 'Paris'
                    ? 'bg-[#2E2E2E] border-white'
                    : 'border-white'
                }`}
                onClick={() =>
                  handleChange(
                    'location',
                    filters.location === 'Paris' ? '' : 'Paris',
                    section
                  )
                }
              >
                Paris
              </button>
            </div>

            <div>
              <div className="font-semibold flex justify-between mb-2 text-white text-sm">
                <span>Styles</span>
                <button
                  onClick={() => clearField('styles', section)}
                  className="text-xs underline"
                >
                  Effacer
                </button>
              </div>
              <div className="flex flex-wrap gap-2">{renderStyleButtons()}</div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <aside className="w-80 bg-black border-r border-grey70 text-white h-full flex flex-col">
      <div className="flex flex-row justify-between px-8 py-4 border-b border-[#181818] sticky top-0 z-10 bg-black">
        <h2 className="text-xl font-bold">Favoris</h2>
        <button
          className="p-3 bg-[#1A1A1A] rounded-full w-[2.375rem] h-[2.375rem] flex items-center"
          onClick={onClose}
        >
          <img src={closeIcon} alt="Fermer" className="w-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {isAuthenticated ? (
          favoritesList.length === 0 ? (
            <div className="h-full w-full flex flex-col items-center justify-center px-6 pt-20 pb-32 text-center gap-6">
              <img src={heartImage} alt="Heart Icon" className="w-20 h-20" />
              <h3 className="text-base font-semibold">
                Tes coups de cœur s’afficheront ici
              </h3>
              <p className="text-sm">
                Ajoute un flash qui t’inspire, un·e artiste qui te plaît ou un
                tattoo à ne pas oublier.
              </p>
              <button
                onClick={() => setActive?.('home')}
                className="w-full max-w-xs bg-white text-black py-3 rounded-full text-sm font-medium"
              >
                Commencer l’exploration
              </button>
            </div>
          ) : (
            ['artist', 'flash', 'tattoo'].map((key) => (
              <div key={key}>
                <button
                  onClick={() => {
                    setOpenSection((prev) => (prev === key ? '' : key));
                    setFilters((prev) => ({
                      ...prev,
                      type: key,
                      styles: [], // reset styles on type switch
                    }));
                  }}
                  className="w-full flex justify-between items-center text-left font-semibold text-white px-8 py-2 border-b border-[#181818]"
                >
                  {key === 'artist'
                    ? 'Artistes'
                    : key === 'flash'
                      ? 'Flashs'
                      : 'Tatouages'}
                  <img
                    src={openSection === key ? arrowUpIcon : arrowDownIcon}
                    alt="Toggle"
                    className="w-3 h-3"
                  />
                </button>
                {openSection === key && renderFilters(key)}
              </div>
            ))
          )
        ) : null}
      </div>
    </aside>
  );
};

export default FavoriteSidebar;
