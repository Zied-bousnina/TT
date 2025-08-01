// components/SortFilter.jsx
import { useState, useEffect, useRef } from 'react';
import triIcon from '../assets/icons/tri_icon.svg';

const options = ['Popularité', 'Disponibilité', 'Note'];

const SortFilter = ({ selectedSort, setSelectedSort, stateLevel }) => {
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowPopup(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={popupRef}>
      {active !== 'flashs' && (
        <span className="w-px h-6 mr-2 bg-gray-500 absolute -right-8 top-1/2 -translate-y-1/2 -ml-3" />
      )}{' '}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setShowPopup(true)}
      >
        <img src={triIcon} alt="sort" className="w-4 h-4" />
        <div>
          <p
            className={`text-xs text-gray-400 ${stateLevel === 2 ? 'hidden' : ''}`}
          >
            Trier par
          </p>
          <p className="font-roboto font-medium">
            {selectedSort || 'Popularité'}
          </p>
        </div>
      </div>
      {showPopup && (
        <div className="absolute left-0 top-full mt-3 w-64 bg-black/60 backdrop-blur-sm text-white p-4 rounded-2xl z-50 shadow-lg px-6">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <img src={triIcon} alt="icon" className="w-4 h-4" />
              Trier par
            </div>
            <button
              className="text-sm underline"
              onClick={() => setSelectedSort(null)}
            >
              Effacer
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {options.map((label) => (
              <div key={label}>
                <button
                  onClick={() => {
                    setSelectedSort(label);
                    // Ne ferme pas le popup ici
                  }}
                  className={`inline-block px-4 text-sm py-2 m rounded-full border whitespace-nowrap ${
                    selectedSort === label
                      ? 'bg-grey85 text-white border-white font-semibold'
                      : 'bg-black text-white border-white/30'
                  }`}
                >
                  {label}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortFilter;
