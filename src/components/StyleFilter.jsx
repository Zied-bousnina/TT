import { useState, useEffect, useRef } from 'react';
import stylesIcon from '../assets/icons/styles_icon.svg';
import searchIcon from '../assets/icons/search_icon.svg';

const stylesList = [
  'Fine Line',
  'Floral',
  'Black & Grey',
  'Lettrage',
  'Minimaliste',
  'Old School',
  'Réaliste',
  'Ornamental',
  'Tribal',
  'Dot',
  'Japonais',
];

const StyleFilter = ({
  selectedStyles,
  setSelectedStyles,
  stateLevel,
  handleSearch,
  selectedFilter,
  setSelectedFilter,
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setSelectedFilter(null);
        setShowPopup(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleStyle = (style) => {
    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter((s) => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  return (
    <div className="relative" ref={popupRef}>
      <div
        className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-3xl relative ${
          showPopup ? 'bg-[#393939]' : ''
        }`}
        onClick={() => {
          setSelectedFilter('style');
          setShowPopup(true);
        }}
      >
        <img src={stylesIcon} alt="styles" className="w-4 h-4" />
        <div>
          <p
            className={`text-xs text-gray-400 ${
              stateLevel === 2 ? 'hidden' : ''
            }`}
          >
            Styles
          </p>
          <p className="font-roboto font-medium">
            {selectedStyles.length > 0 ? selectedStyles.join(', ') : 'Tous'}
          </p>
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 transition"
        >
          <img src={searchIcon} alt="search" className="w-4 h-4" />
        </button>
      </div>

      {showPopup && (
        <div className="absolute left-0 top-full mt-3 w-[400px] bg-black/60 backdrop-blur-sm text-white p-4 rounded-2xl z-50 shadow-lg px-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <img src={stylesIcon} alt="icon" className="w-4 h-4" />
              Styles
            </div>
            <button
              className="text-sm underline"
              onClick={() => setSelectedStyles([])}
            >
              Effacer
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {stylesList.map((style) => (
              <button
                key={style}
                onClick={() => toggleStyle(style)}
                className={`px-4 py-1 rounded-full border text-sm ${
                  selectedStyles.includes(style)
                    ? 'bg-grey85 text-white border-white font-semibold'
                    : 'bg-black text-white border-white/30'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StyleFilter;
