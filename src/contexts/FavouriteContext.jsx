import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getFavouriteArtistes,
  toggleFavouriteArtiste,
} from '../api/services/ArtistesApi';
import {
  getFavouriteFlashs,
  toggleFavouriteFlash,
} from '../api/services/FlashApi';
import {
  getFavouriteTatouages,
  toggleFavouriteTatouage,
} from '../api/services/TatouagesApi';
import { useAuth } from './AuthContext';

const FavouriteContext = createContext();

export const FavouriteProvider = ({ children }) => {
  const [favouriteArtistes, setFavouriteArtistes] = useState([]);
  const [favouriteFlashs, setFavouriteFlashs] = useState([]);
  const [favouriteTatouages, setFavouriteTatouages] = useState([]);
  const [favouritesReady, setFavouritesReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { isAuthenticated, user } = useAuth();

  const fetchFavourites = async () => {
    if (!isAuthenticated || !user?.token) {
      setFavouriteArtistes([]);
      setFavouriteFlashs([]);
      setFavouriteTatouages([]);
      setFavouritesReady(true);
      return;
    }

    try {
      setLoading(true);
      setFavouritesReady(false);

      const [artistesRes, flashsRes, tatouagesRes] = await Promise.all([
        getFavouriteArtistes(user.token),
        getFavouriteFlashs(user.token),
        getFavouriteTatouages(user.token),
      ]);

      setFavouriteArtistes(artistesRes.success ? artistesRes.data : []);
      setFavouriteFlashs(flashsRes.success ? flashsRes.data : []);
      setFavouriteTatouages(tatouagesRes.success ? tatouagesRes.data : []);
    } catch (err) {
      console.error('❌ Erreur chargement favoris :', err);
      setError('Erreur chargement favoris');
    } finally {
      setLoading(false);
      setFavouritesReady(true);
    }
  };

  const toggleArtiste = async (artiste_id, favorite) => {
    if (!user?.token) return;
    const res = await toggleFavouriteArtiste({
      artiste_id,
      favorite,
      token: user.token,
    });
    if (res.success) {
      setFavouriteArtistes((prev) =>
        favorite
          ? [...prev, artiste_id]
          : prev.filter((id) => id !== artiste_id)
      );
    }
  };

  const toggleFlash = async (flash_id, favorite) => {
    if (!user?.token) return;
    const res = await toggleFavouriteFlash({
      flash_id,
      favorite,
      token: user.token,
    });
    if (res.success) {
      setFavouriteFlashs((prev) =>
        favorite ? [...prev, flash_id] : prev.filter((id) => id !== flash_id)
      );
    }
  };

  const toggleTatouage = async (tato_id, favorite) => {
    if (!user?.token) return;
    const res = await toggleFavouriteTatouage({
      tato_id,
      favorite,
      token: user.token,
    });
    if (res.success) {
      setFavouriteTatouages((prev) =>
        favorite ? [...prev, tato_id] : prev.filter((id) => id !== tato_id)
      );
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, [isAuthenticated]);

  return (
    <FavouriteContext.Provider
      value={{
        favouriteArtistes,
        favouriteFlashs,
        favouriteTatouages,
        favouritesReady,
        refreshFavourites: fetchFavourites,
        toggleArtiste,
        toggleFlash,
        toggleTatouage, // 👈 exporté ici
        loading,
        error,
      }}
    >
      {children}
    </FavouriteContext.Provider>
  );
};

export const useFavourites = () => useContext(FavouriteContext);

// Fonctions utilitaires
export const isFlashFavorite = (list, id) => list.includes(id);
export const isArtisteFavorite = (list, id) => list.includes(id);
export const isTatouageFavorite = (list, id) => list.includes(id);
