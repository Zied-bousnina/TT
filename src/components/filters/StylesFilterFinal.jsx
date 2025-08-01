import React from 'react';
import StylesPopup from '../StylesPopup';
import { useFilters } from '../../contexts/FiltersContext';
const stylesList = [
  'Lettrage',
  'Réalisme',
  'Minimaliste',
  'Graphique',
  'Old School',
  'Traditionnel',
];

const StylesFilterFinal = ({
  stateLevel,
  selectedFilter,
  setSelectedFilter,
  onChange,
}) => {
  const isSelected = selectedFilter === 'styles';
  const { filters, redirectToRecherche  } =
    useFilters();

  const handleSearch = () => {
    console.log("aloo alooo alooo");
    redirectToRecherche();
    
  };

  const selectedStyles = Array.isArray(filters.styles) ? filters.styles : [];
  const buttonSizeClass = stateLevel === 2 ? 'w-8 h-8' : 'w-12 h-12';

  // ✅ Texte affiché
  let displayText = 'Lettrage';
  const isAllSelected =
    selectedStyles.length === 0 || selectedStyles.length === stylesList.length;

  if (isAllSelected) {
    displayText = 'Tous';
  } else {
    const hiddenCount = selectedStyles.length - 1;
    if (stateLevel === 2) {
      displayText =
        hiddenCount >= 1 ? `+${selectedStyles.length}` : selectedStyles[0];
    } else {
      displayText =
        hiddenCount > 0
          ? `${selectedStyles[0]}, +${hiddenCount}`
          : selectedStyles[0];
    }
  }

  return (
    <>
      <div
        onClick={() => setSelectedFilter('styles')}
        className={`flex flex-row gap-2 items-center justify-between py-2 rounded-full cursor-pointer ${
          isSelected ? 'bg-[#393939]' : ''
        } ${stateLevel === 2 ? 'pl-[0.56rem] pr-[0.44rem]' : 'px-[0.56rem]'}`}
      >
        {/* Gauche : icône + libellé + texte */}
        <div className="flex flex-row gap-2 items-center overflow-hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="14"
            viewBox="0 0 13 14"
            fill="none"
            className="flex-shrink-0"
          >
            <path
              d="M1.232 12.2678C1.46416 12.5 1.73978 12.6842 2.04314 12.8099C2.3465 12.9355 2.67164 13.0002 3 13.0002M1.232 12.2678C1.70084 12.7366 2.33696 13.0002 3 13.0002M1.232 12.2678C0.763159 11.7989 0.5 11.1628 0.5 10.4998V1.74976C0.5 1.33576 0.836 0.999756 1.25 0.999756H4.75C5.164 0.999756 5.5 1.33576 5.5 1.74976V4.46442M3 13.0002C3.32836 13.0002 3.6535 12.9355 3.95686 12.8099C4.26022 12.6842 4.53585 12.5 4.768 12.2678M3 13.0002C3.66304 13.0002 4.29916 12.7366 4.768 12.2678M3 13.0002L11.75 12.9998C12.164 12.9998 12.5 12.6638 12.5 12.2498V8.74976C12.5 8.33576 12.164 7.99976 11.75 7.99976H9.03533M4.768 12.2678L9.03533 7.99976M4.768 12.2678C5.23684 11.7989 5.5 11.1628 5.5 10.4998V4.46442M9.03533 7.99976L10.9547 6.07976C11.248 5.78776 11.248 5.31309 10.9547 5.01976L8.48 2.54442C8.18667 2.25176 7.712 2.25176 7.42 2.54442L5.5 4.46442M3 10.4998H3.00533V10.5051H3V10.4998Z"
              stroke="#F2F2F2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col justify-between min-w-0">
            {stateLevel !== 2 && (
              <p className="text-[#F2F2F2] font-inter text-[0.75rem] font-semibold leading-normal">
                Styles
              </p>
            )}
            <p
              className={`font-inter text-[0.875rem] font-normal leading-normal ${
                stateLevel === 2
                  ? 'text-[#F2F2F2]'
                  : 'text-[rgba(242,242,242,0.6)]'
              }`}
            >
              {displayText}
            </p>
          </div>
        </div>

        {/* Bouton loupe (log filtres) */}
        <div
          className={`flex-shrink-0 ${buttonSizeClass} justify-center items-center gap-[0.375rem] rounded-full bg-[#F2F2F2] flex`}
          onClick={(e) => {
            e.stopPropagation();
            handleSearch();
            console.log('📤 Filtres sélectionnés :', filters);
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path
              d="M15.7501 15.75L11.8523 11.8523M11.8523 11.8523C12.9073 10.7973 13.4999 9.36653 13.4999 7.87463C13.4999 6.38273 12.9073 4.95194 11.8523 3.89701C10.7974 2.84207 9.36662 2.24942 7.87472 2.24942C6.38282 2.24942 4.95203 2.84207 3.8971 3.89701C2.84217 4.95194 2.24951 6.38273 2.24951 7.87463C2.24951 9.36653 2.84217 10.7973 3.8971 11.8523C4.95203 12.9072 6.38282 13.4998 7.87472 13.4998C9.36662 13.4998 10.7974 12.9072 11.8523 11.8523Z"
              stroke="#1A1A1A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Popup */}
      {isSelected && (
        <StylesPopup
          selectedStyles={selectedStyles}
          setSelectedStyles={(updated) => onChange(updated)}
          onClose={() => setSelectedFilter(null)}
        />
      )}
    </>
  );
};

export default StylesFilterFinal;
