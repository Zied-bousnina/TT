import React, { useState, useEffect } from 'react';
import FlashCard from '../components/FlashCard';
import SkeletonFlashCard from '../components/common/SkeletonFlashCard';
import ScrollableFiveItemView from './ScrollableFiveItemView';
import { getTatouagesByCategory } from '../api/services/TatouagesApi';
import FullScreenTattoo from '../components/FullScreenTattoo';
import { useFilters } from '../contexts/FiltersContext';

const mapApiTatouageToModel = (apiTatouage) => ({
  id: apiTatouage.id,
  image: apiTatouage.image,
  description: apiTatouage.description || '',
  artistName: apiTatouage.artiste_name || 'Artiste inconnu',
  artisteId: apiTatouage.artiste_id,
  user_name: apiTatouage.userName,
  city: apiTatouage.shop?.city,
  shopName: apiTatouage.shop?.name,
  isFavorite: false,
  type: 'tatouage',
});

const TattouagePage = ({ setActive }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [tatouagesByCategory, setTatouagesByCategory] = useState({
    nouveaux: [],
    coups_coeur: [],
    populaires: [],
  });

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [currentSectionKey, setCurrentSectionKey] = useState(null);
  const { handleVoirPlus } = useFilters();
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const res = await getTatouagesByCategory();

      if (res.success) {
        setTatouagesByCategory({
          nouveaux: (res.data.nouveaux || []).map(mapApiTatouageToModel),
          coups_coeur: (res.data.coups_coeur || []).map(mapApiTatouageToModel),
          populaires: (res.data.populaires || []).map(mapApiTatouageToModel),
        });
      } else {
        console.error('❌ Erreur chargement tatouages :', res.message);
      }

      setIsLoading(false);
    };

    fetchData();
  }, []);

  const sections = [
    {
      key: 'nouveaux',
      title: 'Tatouages · Nouveaux',
      onVoirPlus: () => {
        setActive('tatouages');
        handleVoirPlus('tatouages');
      },
    },
    {
      key: 'coups_coeur',
      title: 'Tatouages · Coups de cœur',
      onVoirPlus: () => {
        setActive('tatouages');
        handleVoirPlus('tatouages');
      },
    },
    {
      key: 'populaires',
      title: 'Tatouages · Populaires',
      onVoirPlus: () => {
        setActive('tatouages');
        handleVoirPlus('tatouages');
      },
    },
  ];

  return (
    <div className="min-h-screen text-white flex flex-col gap-8">
      {sections.map(({ key, title, onVoirPlus }) => {
        const items = tatouagesByCategory[key];
        const shouldRender = isLoading || (items && items.length > 0);

        return shouldRender ? (
          <ScrollableFiveItemView
            key={key}
            title={title}
            type="flashs"
            items={isLoading ? Array(5).fill({}) : items}
            renderItem={(item, index) =>
              isLoading ? (
                <SkeletonFlashCard key={index} />
              ) : (
                <FlashCard
                  key={item.id}
                  flash={item}
                  onClick={() => {
                    const list = tatouagesByCategory[key];
                    const realIndex = list.findIndex((t) => t.id === item.id);
                    setSelectedIndex(realIndex);
                    setCurrentSectionKey(key);
                  }}
                />
              )
            }
            onVoirPlus={onVoirPlus} // ✅ ici tu appelles bien la fonction définie dans le tableau `sections`
          />
        ) : null;
      })}

      {/* Modal fullscreen de navigation tatouage */}
      {selectedIndex !== null && currentSectionKey && (
        <FullScreenTattoo
          tattooList={tatouagesByCategory[currentSectionKey]}
          currentIndex={selectedIndex}
          setCurrentIndex={setSelectedIndex}
          onClose={() => {
            setSelectedIndex(null);
            setCurrentSectionKey(null);
          }}
          artistName="Artiste"
        />
      )}
    </div>
  );
};

export default TattouagePage;
