import React, { useRef, useState, useEffect } from 'react';
import heartImage from '../../assets/images/hand_heart_icon.svg';
import notFoundImage from '../../assets/icons/not_found_image.png';
import BottomNavbar from '../BottomNavbar';
import FlashCard from '../FlashCard';
import TattooCard from '../TattooCard';
import FilterMenuIcon from '../../assets/icons/filter_menu_icon.svg';
import triParIcon from '../../assets/icons/tripar_icon.svg';
import ResponsiveGridView from './ResponsiveGridView';
import FullScreenTattoo from '../FullScreenTattoo';

const FavoriteMain = ({
  isAuthenticated,
  favoritesList,
  allFavorites,
  setActive,
  onOpen,
  showSidebar,
  filters,
  removeFromFavorites,
}) => {
  const listScrollRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth <= 744;

  // 🔹 Pour le fullscreen tatouage
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleOpenSidebar = () => {
    if (!showSidebar && onOpen) {
      onOpen();
    }
  };

  // Détection de l'état des filtres
  const isFiltersEmpty =
    !filters.artistName &&
    !filters.keyword &&
    !filters.location &&
    !filters.date &&
    filters.styles.length === 0 &&
    !filters.type;

  const isFilteredEmpty = favoritesList.length === 0 && !isFiltersEmpty;

  // Non connecté
  if (!isAuthenticated) {
    return (
      <main className="flex-1 bg-[#121212] text-white overflow-auto">
        <div className="h-full w-full flex flex-col items-center justify-center px-6 pt-20 pb-32 text-center gap-6">
          <img src={heartImage} alt="Heart Icon" className="w-20 h-20" />
          <p className="text-base font-semibold leading-tight">
            Connecte-toi pour consulter tes favoris
          </p>
          <button
            onClick={() => setActive('login')}
            className="w-full max-w-xs bg-white text-black py-3 rounded-full text-sm font-medium"
          >
            Se connecter
          </button>
        </div>
      </main>
    );
  }

  // Aucun favori total
  if (allFavorites.length === 0) {
    return (
      <main className="flex-1 bg-[#121212] text-white overflow-auto">
        {isMobile ? (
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
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `url('/bg_logo_icon_projects.svg')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100px 100px',
              backgroundPosition: 'center',
            }}
          />
        )}
      </main>
    );
  }

  // Aucun filtre sélectionné → juste fond/logo
  if (isFiltersEmpty) {
    return (
      <main className="flex-1 bg-[#121212] text-white overflow-auto">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url('/bg_logo_icon_projects.svg')`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: '100px 100px',
            backgroundPosition: 'center',
          }}
        />
      </main>
    );
  }

  // Filtres actifs mais aucun résultat
  if (isFilteredEmpty) {
    return (
      <main className="flex-1 bg-[#121212] text-white overflow-auto">
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center">
          <img src={notFoundImage} alt="No favorites" className="w-20 h-20" />
          <p className="text-lg font-semibold">Aucun favori trouvé</p>
          <p className="text-sm text-gray-400">Essaie un autre mot.</p>
        </div>
      </main>
    );
  }

  // Affichage normal des favoris filtrés
  return (
    <main
      className="flex-1 bg-[#121212] text-white p-6 overflow-auto scrollbar-hide pb-16"
      ref={listScrollRef}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">
          <p className="text-white font-inter text-[1.125rem] font-bold leading-normal">
            {(() => {
              const type = favoritesList[0]?.type;
              const label =
                type === 'artist'
                  ? 'Artistes'
                  : type === 'flash'
                  ? 'Flashs'
                  : type === 'tattoo'
                  ? 'Tatouages'
                  : '';
              return `${label} · ${favoritesList.length} résultats`;
            })()}
          </p>
        </h2>

        <div className="flex items-center gap-2">
          <img src={triParIcon} alt="Sort" className="w-6 h-6" />
          <p className="underline underline-offset-8">Trier par</p>
          <button
            className="w-10 h-10 border border-white rounded-full flex items-center justify-center"
            onClick={handleOpenSidebar}
          >
            <img src={FilterMenuIcon} alt="Filter" className="w-5 h-5" />
          </button>
        </div>
      </div>

      <ResponsiveGridView
        type={favoritesList[0]?.type}
        items={favoritesList}
        renderItem={(item, index) => {
          if (item.type === 'artist')
            return (
              <TattooCard
                artist={item}
                preview={true}
                removeFromFavorites={removeFromFavorites}
              />
            );

          if (item.type === 'tattoo') {
            return (
              <FlashCard
                flash={item}
                removeFromFavorites={removeFromFavorites}
                onClick={() => setSelectedIndex(index)} // ✅ Ouvre le FullScreen
              />
            );
          }

          if (item.type === 'flash')
            return (
              <FlashCard
                flash={item}
                removeFromFavorites={removeFromFavorites}
              />
            );

          return null;
        }}
      />

      {/* Fullscreen Tattoo */}
      {selectedIndex !== null && favoritesList[0]?.type === 'tattoo' && (
        <FullScreenTattoo
          tattooList={favoritesList}
          currentIndex={selectedIndex}
          setCurrentIndex={setSelectedIndex}
          onClose={() => setSelectedIndex(null)}
          artistName="Artiste"
        />
      )}

      <BottomNavbar scrollTargetRef={listScrollRef} />
    </main>
  );
};

export default FavoriteMain;
