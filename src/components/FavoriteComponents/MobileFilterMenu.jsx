import React from 'react';
import searchIcon from '../../assets/icons/white_search_icon.svg';
import LocationIcon from '../../assets/icons/location_icon.svg';
import calendarIcon from '../../assets/icons/calendar_icon.svg';
import stylesIcon from '../../assets/icons/styles_icon.svg';
import rightArrow from '../../assets/icons/rightArrowButton.svg';

const MobileFiltersMenu = ({
  showMobileMenu,
  setShowMobileMenu,
  filters,
  setFilters,
  selectedItem,
  expandedSection,
  setExpandedSection,
  toggleStyle,
  tempArtistName,
  setTempArtistName,
  tempKeyword,
  setTempKeyword,
  filteredCount,
  itemLabel,
  ALL_TAGS,
}) => {
  if (!showMobileMenu) return null;

  const isArtist = selectedItem === 'artist';
  const isFlash = selectedItem === 'flash';
  const isTattoo = selectedItem === 'tattoo';

  const renderStyleButtons = () => (
    <div className="pt-4">
      <div className="flex flex-wrap gap-2">
        {ALL_TAGS.map((style) => (
          <button
            key={style}
            onClick={(e) => {
              e.stopPropagation();
              toggleStyle(style, selectedItem);
            }}
            className={`px-6 py-3 rounded-full border text-sm transition ${
              filters.styles.includes(style)
                ? 'border-2 border-white text-white bg-[#2F2F2F]'
                : 'border border-white text-white bg-[#2F2F2F]'
            }`}
          >
            {style}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed top-[88px] inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col">
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {(isArtist || isFlash || isTattoo) && (
          <div className="flex flex-col gap-4 mt-4 text-white text-sm">
            {/* Quoi ? / Qui ? */}
            {(isArtist || isFlash || isTattoo) && (
              <div className="bg-[#1A1A1A] rounded-3xl px-4 py-4">
                <button
                  onClick={() =>
                    setExpandedSection(
                      expandedSection === (isArtist ? 'artistName' : 'quoi')
                        ? null
                        : isArtist
                          ? 'artistName'
                          : 'quoi'
                    )
                  }
                  className="flex justify-between w-full items-center"
                >
                  <div className="flex gap-2 items-center">
                    <img src={searchIcon} alt="search" className="w-4 h-4" />
                    <p className="text-white text-[0.875rem] font-normal">
                      {isArtist ? 'Qui ?' : 'Quoi ?'}
                    </p>
                  </div>
                  <span
                    className={`text-sm ${
                      (isArtist ? filters.artistName : filters.keyword) !== ''
                        ? 'text-white'
                        : 'text-[#B0B0B0]'
                    }`}
                  >
                    {(isArtist ? filters.artistName : filters.keyword) !== ''
                      ? (isArtist ? filters.artistName : filters.keyword).slice(
                          0,
                          20
                        ) + '...'
                      : isArtist
                        ? 'Chercher un artiste'
                        : 'Cherche par mot-clé'}
                  </span>
                </button>
                {expandedSection === (isArtist ? 'artistName' : 'quoi') && (
                  <form onSubmit={(e) => e.preventDefault()} className="pt-4">
                    <div className="flex items-center bg-[#383838] rounded-2xl px-1 py-1 mt-2">
                      <input
                        type="text"
                        placeholder={
                          isArtist
                            ? 'Nom de ton artiste'
                            : 'Tigre, fleur, dragon ...'
                        }
                        value={isArtist ? tempArtistName : tempKeyword}
                        onChange={(e) =>
                          isArtist
                            ? setTempArtistName(e.target.value)
                            : setTempKeyword(e.target.value)
                        }
                        className="text-[16px] bg-transparent text-white placeholder-[#929292] flex-1 p-2 px-4 outline-none"
                      />
                      <button
                        type="button"
                        className="bg-black rounded-full p-3 hover:bg-gray-800 transition"
                        onClick={() => {
                          setFilters({
                            ...filters,
                            [isArtist ? 'artistName' : 'keyword']: isArtist
                              ? tempArtistName
                              : tempKeyword,
                            type: selectedItem,
                          });
                          setExpandedSection(null);
                        }}
                      >
                        <img
                          src={rightArrow}
                          alt="search"
                          className="w-4 h-4"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Où ? */}
            <div className="bg-[#1A1A1A] rounded-3xl px-4 py-4">
              <button
                onClick={() =>
                  setExpandedSection(
                    expandedSection === 'location' ? null : 'location'
                  )
                }
                className="flex justify-between w-full items-center"
              >
                <div className="flex gap-2 items-center">
                  <img src={LocationIcon} alt="location" className="w-4 h-4" />
                  <p className="text-white text-[0.875rem] font-normal">Où ?</p>
                </div>
                <span className="text-sm text-white">
                  {(filters.location || 'Paris').length > 20
                    ? (filters.location || 'Paris').slice(0, 20) + '...'
                    : filters.location || 'Paris'}
                </span>
              </button>

              {expandedSection === 'location' && (
                <form onSubmit={(e) => e.preventDefault()} className="pt-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFilters({
                            ...filters,
                            location:
                              (filters.location || 'Paris') === 'Paris'
                                ? ''
                                : 'Paris',
                            type: selectedItem,
                          })
                        }
                        className="rounded-full border text-sm transition px-6 py-3 bg-[#2F2F2F] text-white border-white"
                      >
                        Paris
                      </button>
                    </div>
                    <p className="text-[#B0B0B0] text-sm">
                      Faites-nous savoir si vous aimeriez voir PlaceHolder dans
                      votre ville 😊
                    </p>
                    <div className="flex items-center bg-[#2A2A2A] rounded-2xl px-2 py-2">
                      <input
                        type="text"
                        placeholder="Entrez votre ville ..."
                        className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none px-2 text-sm"
                        value={filters.location}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            location: e.target.value,
                            type: selectedItem,
                          })
                        }
                      />
                      <button
                        onClick={() => setExpandedSection(null)}
                        className="bg-black rounded-full p-3 ml-2 hover:bg-gray-800 transition"
                      >
                        <img src={rightArrow} alt="OK" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Quand ? (Uniquement pour artist) */}
            {isArtist && (
              <div className="bg-[#1A1A1A] rounded-3xl px-4 py-4">
                <button
                  onClick={() =>
                    setExpandedSection(
                      expandedSection === 'date' ? null : 'date'
                    )
                  }
                  className="flex justify-between w-full items-center"
                >
                  <div className="flex gap-2 items-center">
                    <img
                      src={calendarIcon}
                      alt="location"
                      className="w-4 h-4"
                    />
                    <p className="text-white text-[0.875rem] font-normal">
                      Quand ?
                    </p>
                  </div>
                  <span className="text-sm text-white">
                    {filters.date || 'Peu importe'}
                  </span>
                </button>

                {expandedSection === 'date' && (
                  <div className="pt-4 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Peu importe',
                        'Aujourd’hui',
                        'Demain',
                        'Cette semaine',
                        'Ce mois',
                      ].map((option) => {
                        const isSelected =
                          (filters.date === '' && option === 'Peu importe') ||
                          filters.date === option;

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setFilters({
                                ...filters,
                                date:
                                  filters.date === option ||
                                  (option === 'Peu importe' &&
                                    filters.date === '')
                                    ? ''
                                    : option === 'Peu importe'
                                      ? ''
                                      : option,
                                type: 'artist',
                              })
                            }
                            className={`px-6 py-3 rounded-full text-sm transition ${
                              isSelected
                                ? 'border-2 border-white text-white bg-[#2F2F2F]'
                                : 'border border-white text-white bg-[#2F2F2F]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Styles */}
            <div className="bg-[#1A1A1A] rounded-3xl px-4 py-4">
              <button
                onClick={() =>
                  setExpandedSection(
                    expandedSection === 'styles' ? null : 'styles'
                  )
                }
                className="flex justify-between w-full items-center"
              >
                <div className="flex gap-2 items-center">
                  <img src={stylesIcon} alt="styles" className="w-4 h-4" />
                  <p className="text-white text-[0.875rem] font-normal">
                    Styles
                  </p>
                </div>
                <span className="text-sm text-white text-right">
                  {filters.styles.length === 0
                    ? 'Sélectionne des styles'
                    : filters.styles.length === ALL_TAGS.length
                      ? 'Tous'
                      : filters.styles.length <= 2
                        ? filters.styles.join(', ')
                        : `${filters.styles.slice(0, 2).join(', ')} +${
                            filters.styles.length - 2
                          }`}
                </span>
              </button>

              {expandedSection === 'styles' && renderStyleButtons()}
            </div>
          </div>
        )}
      </div>

      {/* Fixed footer */}
      <div className="bg-[#1A1A1A] px-6 py-4 flex justify-between items-center border-t border-gray-600 z-50">
        <button
          className="text-sm text-white underline"
          onClick={() =>
            setFilters({
              artistName: '',
              keyword: '',
              location: '',
              date: '',
              styles: [],
              type: selectedItem,
            })
          }
        >
          Tout effacer
        </button>
        <button
          className={`px-4 py-2 rounded-full font-medium text-sm text-black ${
            filteredCount === 0
              ? 'bg-[#B0B0B0] cursor-not-allowed '
              : 'bg-white '
          }`}
          onClick={() => {
            if (filteredCount > 0) setShowMobileMenu(false);
          }}
          disabled={filteredCount === 0}
        >
          {filteredCount === 0
            ? 'Aucun résultat'
            : `Afficher ${filteredCount} ${itemLabel}`}
        </button>
      </div>
    </div>
  );
};

export default MobileFiltersMenu;
