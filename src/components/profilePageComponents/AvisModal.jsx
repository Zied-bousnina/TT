import React, { useState, useRef, useEffect } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import AvisComponent from './AvisComponent';
import heart from '../../assets/icons/menu_heat_icon.svg';
import etoile from '../../assets/icons/etoile_icon.svg';
import fltrIcon from '../../assets/icons/filter.svg';

const sortingOptions = [
  { label: 'Les plus récents', value: 'recent', icon: heart },
  { label: 'Meilleures notes', value: 'best', icon: etoile },
  { label: 'Moins bonnes notes', value: 'worst', icon: etoile },
];

const AvisModal = ({ onClose, avis = [] }) => {
  const [sortBy, setSortBy] = useState('recent');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

const sortedAvis = [...avis].sort((a, b) => {
  if (sortBy === 'best') return b.avis - a.avis;
  if (sortBy === 'worst') return a.avis - b.avis;
  // Tri par date décroissante (plus récent d'abord)
  return new Date(b.date) - new Date(a.date);
});

  // Fermer le menu si clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-black text-white rounded-2xl w-[34.375rem] max-h-[41.5625rem] shadow-lg p-6 relative">
        {/* Header */}
        <div className="flex flex-col w-full gap-3">
          <div className="flex justify-end mb-6">
            <button onClick={onClose}>
              <img src={closeIcon} alt="Fermer" className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex justify-between items-center mb-4 relative"
            ref={menuRef}
          >
            <h2 className="text-lg font-semibold">{avis.length} avis</h2>

            {/* Bouton de tri */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 border-[0.8px] border-[#F2F2F2] rounded-[1.875rem] px-[0.69rem] py-1 text-[#F2F2F2] font-inter text-[0.75rem] font-medium leading-none hover:text-white"
            >
              <img src={fltrIcon} alt="Filtrer" />
              {sortingOptions.find((opt) => opt.value === sortBy)?.label}
            </button>

            {/* Menu déroulant */}
            {menuOpen && (
              <div className="absolute top-12 right-0 bg-black border border-[#F2F2F2] rounded-[1.875rem] px-6 py-3 flex flex-col gap-3 z-50 w-fit">
                {sortingOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value);
                      setMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 text-left hover:opacity-100 ${
                      sortBy === option.value ? 'opacity-100' : 'opacity-70'
                    } text-[#F2F2F2] font-inter text-[0.75rem] font-normal leading-none`}
                  >
                    <img
                      src={option.icon}
                      alt={option.label}
                      className="w-4 h-4"
                    />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Avis List */}
        <div className="space-y-6 max-h-[28rem] overflow-y-auto pr-2 scrollbar-hide">
          {sortedAvis.map((a, index) => (
            <AvisComponent
              key={index}
              userName={a.user}
              userInitial={a.user?.charAt(0) || '?'}
              rating={a.avis}
              date={a.date}
              comment={a.message}
              imageUrl={a.image || undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AvisModal;
