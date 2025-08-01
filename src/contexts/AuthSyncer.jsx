// src/components/AuthSyncer.jsx
import { useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useFavourites } from './FavouriteContext';

const AuthSyncer = () => {
  const { isAuthenticated } = useAuth();
  const { refreshFavourites } = useFavourites();

  useEffect(() => {
    if (isAuthenticated) {
      refreshFavourites();
    }
  }, [isAuthenticated]);

  return null;
};

export default AuthSyncer;
