import React, { useState, useEffect, useRef, useMemo } from 'react';
import TattouageCard from '../cards/TattouageCard';
import closeIcon from '../../assets/icons/Icon_close.svg';
import tertiaryTrueIcon from '../../assets/icons/tertiary_true_icon.svg';
import tertiaryFalseIcon from '../../assets/icons/tertiary_false_icon.svg';
import FullScreenTattooModal from './FullScreenTattooModal';
import rightArrow from '../../assets/icons/right_scroll_filter_icon.svg';
import leftArrow from '../../assets/icons/left_scroll_filter_icon.svg';
import FlashGalleryCard from '../cards/FlashGalleryCard';

const TattooGalleryModal = ({ onClose, list, galleryType, reserverFlash, name, contacterModal, setContacterModal }) => {
  const [tertiary, setTertiary] = useState(false);
  const [gridCols, setGridCols] = useState(1);
  const [selected, setSelected] = useState(null);
  const [activeFilters, setActiveFilters] = useState(['Tous']);

  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  // ✅ Tags dynamiques
  const allTags = useMemo(() => {
    const tags = list.flatMap((item) => item.tags || []);
    const unique = Array.from(new Set(tags));
    return ['Tous', ...unique];
  }, [list]);

  // ✅ Responsive grid
  useEffect(() => {
    const calculateGridColumns = () => {
      const width = window.innerWidth;
      let cols = 1;

      if (width >= 1128) cols = 4;
      else if (width >= 950) cols = 3;
      else if (width >= 550) cols = 2;
      else cols = 1;

      if (tertiary && width >= 950) cols += 1;
      else if (tertiary && width < 375) cols = 2;

      setGridCols(cols);
    };

    calculateGridColumns();
    window.addEventListener('resize', calculateGridColumns);
    return () => window.removeEventListener('resize', calculateGridColumns);
  }, [tertiary]);

  // ✅ Scroll gradient visibility
  const updateGradients = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 10);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };
    // 🔹 Bloque le scroll de la page quand la modal est ouverte
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateGradients();
    el.addEventListener('scroll', updateGradients);
    window.addEventListener('resize', updateGradients);

    return () => {
      el.removeEventListener('scroll', updateGradients);
      window.removeEventListener('resize', updateGradients);
    };
  }, []);

  // ✅ Fermer avec touche Échap
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const scrollByAmount = 150;
  const handleScrollLeft = () =>
    scrollRef.current.scrollBy({ left: -scrollByAmount, behavior: 'smooth' });
  const handleScrollRight = () =>
    scrollRef.current.scrollBy({ left: scrollByAmount, behavior: 'smooth' });

  const toggleFilter = (filter) => {
    setActiveFilters(filter === 'Tous' ? ['Tous'] : [filter]);
  };

  const filteredTattoos = activeFilters.includes('Tous')
    ? list
    : list.filter((t) => t.tags?.some((tag) => activeFilters.includes(tag)));

  return (
    <>
      {/* Overlay clicable */}
      <div
        className="fixed inset-0 backdrop-blur-sm z-40"
        onClick={onClose} // Ferme si on clique sur le fond
      >
        <div
          className="fixed inset-0 pt-[3rem] pb-8 px-[2rem]"
          onClick={(e) => e.stopPropagation()} // Empêche la fermeture quand on clique dans la modal
        >
          <div
            className="bg-black rounded-xl relative h-full flex flex-col overflow-hidden shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 mb-8">
              <div />
              <p className="text-white font-semibold text-[2rem] font-inter">
                {galleryType === 'flash' ? 'Flashs' : 'Portfolio'}
              </p>
              <div className="flex flex-row gap-2">
                <button
                  onClick={() => setTertiary((prev) => !prev)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-grey85 text-black shadow-md hover:scale-105 transition"
                >
                  <img
                    src={tertiary ? tertiaryFalseIcon : tertiaryTrueIcon}
                    alt={tertiary ? 'Désactiver tertiary' : 'Activer tertiary'}
                  />
                </button>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-grey85 text-black shadow-md hover:scale-105 transition"
                >
                  <img src={closeIcon} alt="close" />
                </button>
              </div>
            </div>

            {/* Filtres dynamiques */}
            <div className="relative px-6 mb-8">
              <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

              {showLeft && (
                <button
                  onClick={handleScrollLeft}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 rounded-full p-2 hover:scale-110 transition"
                >
                  <img src={leftArrow} alt="Scroll left" className="w-8" />
                </button>
              )}
              {showRight && (
                <button
                  onClick={handleScrollRight}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 rounded-full p-2 hover:scale-110 transition"
                >
                  <img src={rightArrow} alt="Scroll right" className="w-8" />
                </button>
              )}

              <div
                ref={scrollRef}
                className="flex gap-2 overflow-x-auto scrollbar-hide whitespace-nowrap px-4 relative z-0"
              >
                {allTags.map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleFilter(tag)}
                    className={`px-6 py-3 rounded-full border text-sm shrink-0 ${
                      activeFilters.includes(tag)
                        ? 'bg-[#222222] border-2 text-white border-white font-semibold'
                        : 'border-white text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Grille responsive */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 scrollbar-hide">
              <div
                className="grid gap-8"
                style={{
                  gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
                }}
              >
                {filteredTattoos.map((item, idx) =>
                  galleryType === 'flash' ? (
                    <FlashGalleryCard
                      key={item.id || idx}
                      flash={item}
                      onClick={() => reserverFlash(item)}
                    />
                  ) : (
                    <TattouageCard
                      key={item.id || idx}
                      tattouage={item}
                      tertiary={tertiary}
                      onClick={() => setSelected(item)}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen modal */}
      <FullScreenTattooModal
        tattouage={selected}
        onClose={() => setSelected(null)}
        onPrev={() => {
          const current = list.findIndex((t) => t.id === selected.id);
          const prevIndex = (current - 1 + list.length) % list.length;
          setSelected(list[prevIndex]);
        }}
        onNext={() => {
          const current = list.findIndex((t) => t.id === selected.id);
          const nextIndex = (current + 1) % list.length;
          setSelected(list[nextIndex]);
        }}
        currentIndex={list.findIndex((t) => t.id === selected?.id)}
        total={list.length}
        name={name}
        contacterModal={contacterModal}
        setContacterModal={setContacterModal}
      />
    </>
  );
};

export default TattooGalleryModal;
