import React, { useEffect } from 'react';
import ArtistCard from '../ArtistCard';
import FlashCard from '../FlashCard';
import TattooCard from '../TattooCard';
import ResponsiveGridView from './ResponsiveGridView';

const FavoriteMainMobile = ({
  favoritesList = [],
  setActive,
  allFavorites,
}) => {
  const currentType = favoritesList[0]?.type || '';

  useEffect(() => {
    console.log('Favorites List:', favoritesList);
    console.log('All Favorites:', allFavorites);
  }, [favoritesList, allFavorites]);

  return (
    <main className="flex-1 bg-[#121212] text-white overflow-auto pb-24 scrollbar-hide py-8 px-6">
      {favoritesList.length === 0 ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-lg">Aucun favori trouvé.</p>
          <button
            onClick={() => setActive?.('home')}
            className="bg-white text-black px-4 py-2 rounded-full text-sm"
          >
            Revenir à l’accueil
          </button>
        </div>
      ) : (
        <>
          {/* ▶️ Compteur et type */}
          <div className="w-full flex justify-start mb-4 ">
            <p className="text-white font-inter text-[1.125rem] font-bold leading-normal">
              {currentType === 'artist'
                ? 'Artistes'
                : currentType === 'flash'
                  ? 'Flashs'
                  : currentType === 'tattoo'
                    ? 'Tatouages'
                    : ''}
              {' . '}
              {favoritesList.length}
              {' résultats'}
            </p>
          </div>

          <ResponsiveGridView
            type={favoritesList[0]?.type === 'flash' ? 'flashs' : 'default'}
            items={favoritesList}
            renderItem={(item) => {
              if (item.type === 'artist') return <TattooCard artist={item} />;
              if (item.type === 'flash') return <FlashCard flash={item} />;
              if (item.type === 'tattoo') return <TattooCard artist={item} />;
              return null;
            }}
          />
        </>
      )}
    </main>
  );
};

export default FavoriteMainMobile;
