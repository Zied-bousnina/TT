import closeIcon from '../assets/icons/Icon_close.svg';
import nextIcon from '../assets/icons/next_icon.svg';
import previousIcon from '../assets/icons/previous_icon.svg';
import { useEffect, useState } from 'react';
import {
  useFavourites,
  isTatouageFavorite,
} from '../contexts/FavouriteContext';
import ContacterModalForTatoo from './ContacterModalForTatoo';
import { getArtisteById } from '../api/services/ArtistesApi';
import { useNavigate } from 'react-router-dom';

const FullScreenTattoo = ({
  tattooList = [],
  currentIndex = 0,
  onClose,
  setCurrentIndex,
}) => {
 
  
  const { favouriteTatouages, toggleTatouage } = useFavourites();
  const [showContacter, setShowContacter] = useState(false);
  const [loading, setLoading] = useState(false); // 🔹 État du loader
  const navigate = useNavigate();
  const tattoo = tattooList[currentIndex];
 console.log("wesh alors: ",tattoo);
  // ✅ Gestion clavier
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        goToPrev();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      } else if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, tattooList]);

  if (!tattoo) return null;

  const isFavorite = isTatouageFavorite(favouriteTatouages, tattoo.id);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    toggleTatouage(tattoo.id, !isFavorite);
  };

  const goToPrev = () => {
    if (tattooList.length > 1) {
      const newIndex =
        (currentIndex - 1 + tattooList.length) % tattooList.length;
      setCurrentIndex(newIndex);
    }
  };

  const goToNext = () => {
    if (tattooList.length > 1) {
      const newIndex = (currentIndex + 1) % tattooList.length;
      setCurrentIndex(newIndex);
    }
  };

  /**
   * 1️⃣ Récupérer l'artiste par ID
   */
  const fetchArtisteById = async (artisteId) => {
    try {
      setLoading(true); // 🔹 Active le loader
      const res = await getArtisteById(artisteId);
      if (res.success) return res.data;
      console.error('Erreur récupération artiste :', res.message);
      return null;
    } catch (error) {
      console.error('Erreur API artiste :', error);
      return null;
    } finally {
      setLoading(false); // 🔹 Désactive le loader
    }
  };

  /**
   * 2️⃣ Aller vers réservation flash
   */
  const handleGoToFlashReservation = async () => {
    const artiste = await fetchArtisteById(tattoo.artisteId);
    if (artiste) {
      navigate(`/artistpage/${artiste.user_name}`, {
        state: {
          artiste,
          tatouageId: tattoo.id,
          action: 'RESERVER_FLASH', // 🔹 Indicateur pour déclencher une action
        },
      });
    }
  };

  /**
   * 3️⃣ Aller vers création projet
   */
  const handleGoToCreateProject = async () => {
    const artiste = await fetchArtisteById(tattoo.artisteId);
    if (artiste) {
      navigate(`/artistpage/${artiste.user_name}`, {
        state: {
          artiste,
          tatouageId: tattoo.id,
          action: 'CREER_PROJET', // 🔹 Indicateur pour déclencher une autre action
        },
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center px-8 pb-4">
      {/* Header */}
      <div className="flex justify-between items-center w-full text-white mb-4 py-4 text-sm">
        <button onClick={onClose} className="flex items-center gap-2 hover:underline">
          <img src={closeIcon} alt="close" className="w-3" />
          Fermer
        </button>
        <span>
          {currentIndex + 1}/{tattooList.length}
        </span>
        <div className="flex gap-4">
          <button onClick={toggleFavorite} className="flex items-center gap-1 hover:underline">
            {isFavorite ? (
              <svg width="27" height="25" viewBox="0 0 44 42" fill="none">
                <path
                  d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
                  fill="#EF4961"
                  stroke="#EF4961"
                  strokeWidth="2"
                />
              </svg>
            ) : (
              <svg width="27" height="25" viewBox="0 0 44 42" fill="none">
                <path
                  d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
                  fill="black"
                  fillOpacity="0.5"
                  stroke="#F2F2F2"
                  strokeWidth="2"
                />
              </svg>
            )}
            <span>Enregistrer</span>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <button onClick={goToPrev} className="absolute left-0 top-1/2 -translate-y-1/2 p-4">
        <img src={previousIcon} alt="Précédent" />
      </button>
      <button onClick={goToNext} className="absolute right-0 top-1/2 -translate-y-1/2 p-4">
        <img src={nextIcon} alt="Suivant" />
      </button>

      {/* Image */}
      <div className="relative flex items-center justify-center w-full max-w-6xl h-full">
        <img
          src={tattoo.image}
          alt="Zoom Tattoo"
          className="h-full object-contain rounded-md"
        />
      </div>

      {/* Loader */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {/* Description */}
      <div className="text-center text-white mt-4 text-sm opacity-80 px-4">
        {tattoo.description}
      </div>

      {/* Bouton contacter */}
      <div className="text-center mt-4 mb-2">
        <button
          onClick={() => setShowContacter(true)}
          className="text-white text-sm underline opacity-90 hover:opacity-100"
        >
          Contacter {tattoo.artistName}
        </button>
      </div>

      {/* Modal contacter */}
      {showContacter && (
        <ContacterModalForTatoo
          onClose={() => setShowContacter(false)}
          onFlash={handleGoToFlashReservation}
          onProjet={handleGoToCreateProject}
        />
      )}
    </div>
  );
};

export default FullScreenTattoo;
