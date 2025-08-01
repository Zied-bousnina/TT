import closeIcon from '../../assets/icons/Icon_close.svg';
import shareIcon from '../../assets/icons/share_icon.svg';
import nextIcon from '../../assets/icons/next_icon.svg';
import previousIcon from '../../assets/icons/previous_icon.svg';
import { useEffect } from 'react';
import {
  useFavourites,
  isTatouageFavorite,
} from '../../contexts/FavouriteContext';

const FullScreenTattooModal = ({
  tattouage,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  total,
  name,
  contacterModal,
  setContacterModal,
}) => {
  const { favouriteTatouages, toggleTatouage } = useFavourites();

  const isFavorite = isTatouageFavorite(favouriteTatouages, tattouage?.id);

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleTatouage(tattouage.id, !isFavorite);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      } else if (event.key === 'Escape') {
        onClose(); // ESC pour fermer
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onPrev, onNext, onClose]);

  if (!tattouage) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center px-8 pb-4">
      {/* Header */}
      <div className="flex justify-between items-center w-full text-white mb-4 py-4 text-sm">
        <button
          onClick={onClose}
          className="flex items-center gap-[0.38rem] hover:underline"
        >
          <img src={closeIcon} alt="close" className="w-3" />
          Fermer
        </button>
        <span>
          {currentIndex + 1}/{total}
        </span>
        <div className="flex gap-4">
          <button className="flex items-center gap-[0.38rem] hover:underline">
            <img src={shareIcon} alt="Partager" className="w-3" />
            <p className="underline underline-offset-1">Partager</p>
          </button>
          <button
            className="flex items-center gap-[0.2rem] hover:underline"
            onClick={handleToggleFavorite}
          >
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
            <p className="underline underline-offset-1">Enregistrer</p>
          </button>
        </div>
      </div>

      {/* Previous Button */}
      <button
        onClick={onPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 text-white text-3xl p-4 transition"
      >
        <img src={previousIcon} alt="Précédent" />
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 text-white text-3xl p-4 transition"
      >
        <img src={nextIcon} alt="Suivant" />
      </button>

      {/* Image */}
      <div className="relative flex items-center justify-center w-full max-w-6xl h-full">
        <img
          src={tattouage.image}
          alt="Zoom Tattoo"
          className="h-full object-contain rounded-md"
        />
      </div>

      {/* Description */}
      <div className="text-center text-white mt-4 text-sm opacity-80 px-4">
        {tattouage.description}
      </div>

      {/* Contact */}
      <div className="text-center mt-4 mb-2">
        <button
          className="text-white text-sm underline opacity-90 hover:opacity-100"
          onClick={() => {
            setContacterModal({
              open: true,
              closeFullScreenModal: onClose, // 🔹 on passe la fonction onClose ici
            });
          }}
        >
          Contacter {name}
        </button>
      </div>
    </div>
  );
};

export default FullScreenTattooModal;
