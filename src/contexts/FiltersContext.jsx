import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllArtistes } from '../api/services/ArtistesApi';
import { getAllFlashs } from '../api/services/FlashApi';
import { getAllTatouages } from '../api/services/TatouagesApi';
import { useNavigate } from 'react-router-dom';

export const FiltersContext = createContext();

export const FiltersProvider = ({ children }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const parseParams = () => ({
    who: searchParams.get('who') || '',
    what: searchParams.get('what') || '',
    where: searchParams.get('where') || '',
    when: searchParams.get('when') || '',
    styles: searchParams.getAll('styles') || [],
    type: searchParams.get('type') || 'flashs',
  });

  const [filters, setFilters] = useState(parseParams());

  const navigate = useNavigate();

  useEffect(() => {
    setFilters(parseParams());
  }, [searchParams]);

  const updateFilter = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
  };

  const setType = (newType) => {
    updateFilter('type', newType);
  };

  const handleVoirPlus = (type) => {
    const resetFilters = {
      who: '',
      what: '',
      where: '',
      when: '',
      styles: [],
      type,
    };
    navigate(`/recherche?type=${type}`);
  };

  

  const redirectToRecherche = (customFilters = filters) => {
    const params = new URLSearchParams();
    Object.entries(customFilters).forEach(([key, val]) => {
      if (Array.isArray(val)) {
        val.forEach((v) => v && params.append(key, v));
      } else if (val) {
        params.set(key, val);
      }
    });
    navigate(`/recherche?${params.toString()}`);
  };

  return (
    <FiltersContext.Provider
      value={{
        filters,
        updateFilter,
        setType,
        handleVoirPlus,

        redirectToRecherche,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};

export const useFilters = () => useContext(FiltersContext);
