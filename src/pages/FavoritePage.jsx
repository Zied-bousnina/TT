import React, { useState, useEffect } from 'react';
import FavoriteHeader from '../components/FavoriteComponents/FavoriteHeader';
import { useAuth } from '../contexts/AuthContext';
import Flash from '../models/Flash';
import Tattoo from '../models/Tattoo';
import FavoriteSidebar from '../components/FavoriteComponents/FavoriteSidebar';
import FavoriteMain from '../components/FavoriteComponents/FavoriteMain';
import BottomNavbar from '../components/BottomNavbar';
import FavoriteMainMobile from '../components/FavoriteComponents/FavoriteMainMobile';
import { getAllFavouriteFlashs } from '../api/services/FlashApi';
import { getAllFavouriteArtistes } from '../api/services/ArtistesApi';
import { getAllFavouriteTatouages } from '../api/services/TatouagesApi';

const FavoritePage = ({ setActive }) => {
  const { isAuthenticated, user } = useAuth();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isDesktop = windowWidth > 744;
  const [showSidebar, setShowSidebar] = useState(isDesktop);
  const [selectedItem, setSelectedItem] = useState('artist');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    artistName: '',
    keyword: '',
    location: '',
    date: '',
    styles: [],
    type: 'artist',
  });

  const [favouriteFlashs, setFavouriteFlashs] = useState([]);
  const [favouriteArtistes, setFavouriteArtistes] = useState([]);
  const [favouriteTatouages, setFavouriteTatouages] = useState([]);

  useEffect(() => {
    const fetchAllFavourites = async () => {
      try {
        const [flashs, artists, tattoos] = await Promise.all([
          getAllFavouriteFlashs(user.token),
          getAllFavouriteArtistes(user.token),
          getAllFavouriteTatouages(user.token),
        ]);

        if (flashs.success) {
          const transformed = flashs.data.map((item) => ({
            id: item.id,
            image: item.image,
            artistName: item.artiste_name,
            location: item.shop?.city || 'Inconnu',
            city: item.shop?.city,
            shopName: item.shop?.name,
            tags: item.tags || [],
            isFavorite: true,
            type: 'flash',
          }));
          setFavouriteFlashs(transformed);
        }

        if (artists.success) {
          const transformed = artists.data.map((artist) => ({
            id: artist.id,
            name: artist.name,
            location: `${artist.shops[0]?.name || 'Inconnu'}, ${artist.shops[0]?.ville || 'Studio inconnu'}`,
            rating: artist.rate,
            reviewsCount: artist.avis?.length || 0,
            tags: artist.tags || [],
            badge: artist.sub_tags?.includes('Populaire')
              ? 'populaire'
              : artist.sub_tags?.includes('Artiste expert')
                ? 'coup_de_coeur'
                : 'new',
            images: (artist.tatouages || []).slice(0, 5).map((t) => t.image),
            isFavorite: true,
            type: 'artist',
            disponibilite: artist.next_availability,
            user_name: artist.user_name,
          }));
          setFavouriteArtistes(transformed);
        }

        if (tattoos.success) {
          const transformed = tattoos.data.map((t) => ({
            id: t.id,
            image: t.image,
            artistName: t.artiste_name,
            artisteId: t.artiste_id,
            location: t.shop?.city || 'Inconnu',
            city: t.shop?.city || '',
            shopName: t.shop?.name || '',
            tags: t.tags || [],
            isFavorite: true,
            type: 'tattoo',
          }));
          setFavouriteTatouages(transformed);
        }
      } catch (err) {
        console.error('Erreur chargement favoris', err);
      } finally {
        setLoading(false); // ← FIN DU LOADING
      }
    };

    fetchAllFavourites();
  }, []);

  const favoritesList = [
    ...favouriteArtistes,
    ...favouriteTatouages,
    ...favouriteFlashs,
  ];

  const filteredList = favoritesList.filter((item) => {
    if (item.type !== filters.type) return false;

    const locationMatch = filters.location
      ? item.location?.toLowerCase().includes(filters.location.toLowerCase())
      : true;

    const stylesMatch =
      filters.styles?.length > 0
        ? filters.styles.some((style) => item.tags?.includes(style))
        : true;

    if (filters.type === 'artist') {
      const nameMatch = filters.artistName
        ? item.name?.toLowerCase().includes(filters.artistName.toLowerCase())
        : true;
      return nameMatch && locationMatch && stylesMatch;
    }

    if (filters.type === 'flash' || filters.type === 'tattoo') {
      const keywordMatch = filters.keyword
        ? Object.values(item).some(
            (val) =>
              typeof val === 'string' &&
              val.toLowerCase().includes(filters.keyword.toLowerCase())
          )
        : true;
      return keywordMatch && locationMatch && stylesMatch;
    }

    return true;
  });

  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      const newIsDesktop = newWidth > 744;

      setWindowWidth(newWidth);
      setShowSidebar(newIsDesktop);
      if (newIsDesktop) setShowMobileMenu(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const removeFromFavorites = (id, type) => {
    if (type === 'artist') {
      setFavouriteArtistes((prev) => prev.filter((a) => a.id !== id));
    } else if (type === 'flash') {
      setFavouriteFlashs((prev) => prev.filter((f) => f.id !== id));
    } else if (type === 'tattoo') {
      setFavouriteTatouages((prev) => prev.filter((t) => t.id !== id));
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#1A1A1A] h-screen overflow-x-hidden">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-[88px] flex flex-col h-screen">
      <FavoriteHeader
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
        filters={filters}
        setFilters={setFilters}
        favoritesList={favoritesList}
      />
      <div className="flex flex-1 overflow-hidden">
        {isDesktop && showSidebar && (
          <FavoriteSidebar
            favoritesList={favoritesList}
            setActive={setActive}
            filters={filters}
            setFilters={setFilters}
            onClose={() => setShowSidebar(false)}
          />
        )}
        {isDesktop ? (
          <FavoriteMain
            isAuthenticated={isAuthenticated}
            favoritesList={filteredList}
            allFavorites={favoritesList}
            setActive={setActive}
            onOpen={() => setShowSidebar(true)}
            showSidebar={showSidebar}
            filters={filters}
            removeFromFavorites={removeFromFavorites}
          />
        ) : (
          <FavoriteMainMobile
            isAuthenticated={isAuthenticated}
            favoritesList={filteredList}
            allFavorites={favoritesList}
            setActive={setActive}
            onOpen={() => setShowSidebar(true)}
            showSidebar={showSidebar}
            filters={filters}
          />
        )}
      </div>
      {!isDesktop && !showMobileMenu && <BottomNavbar />}
    </div>
  );
};

export default FavoritePage;
