import React, { useEffect } from 'react';
import logo from '../../assets/images/logo-placeholder.svg';
import HeaderSectionMenu from '../HeaderSectionMenu';
import { useNavigate } from 'react-router-dom';
import FilterBarDesktopLevel2 from '../FilterBarDesktopLevel2';

const ArtisteHeader = ({
  isRightColumnVisible,
  scrollContainerRef,
  isContacterVisible,
  setContacterModal,
}) => {
  const navigate = useNavigate();

  // 🔹 Récupérer et logguer les filtres du localStorage
  useEffect(() => {
    const savedFilters = localStorage.getItem('filters');
    if (savedFilters) {
      const filters = JSON.parse(savedFilters);
      console.log('📦 Filtres récupérés dans ArtisteHeader :', filters);
    } else {
      console.log('⚠️ Aucun filtre trouvé dans le localStorage.');
    }
  }, []); // s'exécute une seule fois au montage

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    const container = scrollContainerRef?.current;

    if (section && container) {
      const containerTop = container.getBoundingClientRect().top;
      const sectionTop = section.getBoundingClientRect().top;
      const offset = -105;

      const scrollY = sectionTop - containerTop + container.scrollTop + offset;
      container.scrollTo({ top: scrollY, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-black flex items-center justify-center fixed top-0 left-0 z-40 h-20">
      <div className="flex justify-between items-center max-w-[70rem] w-full px-8">
        {isRightColumnVisible ? (
          <>
            <ul className="flex flex-row gap-[2.19rem]">
              <li
                onClick={() => scrollToSection('portfolio')}
                className="cursor-pointer text-[#F2F2F2] text-[0.875rem]"
              >
                Portfolio
              </li>
              <li
                onClick={() => scrollToSection('flashs')}
                className="cursor-pointer text-[#F2F2F2] text-[0.875rem]"
              >
                Flashs
              </li>
              <li
                onClick={() => scrollToSection('adresse')}
                className="cursor-pointer text-[#F2F2F2] text-[0.875rem]"
              >
                Adresse
              </li>
              <li
                onClick={() => scrollToSection('infos')}
                className="cursor-pointer text-[#F2F2F2] text-[0.875rem]"
              >
                Informations
              </li>
              <li
                onClick={() => scrollToSection('avis')}
                className="cursor-pointer text-[#F2F2F2] text-[0.875rem]"
              >
                Avis
              </li>
              <li
                onClick={() => scrollToSection('questions')}
                className="cursor-pointer text-[#F2F2F2] text-[0.875rem]"
              >
                Questions
              </li>
            </ul>
            {isContacterVisible ? (
              <button
                className="text-[rgba(0,0,0,0.75)] font-inter text-base font-medium leading-normal bg-white rounded-full px-6 py-3"
                onClick={() =>
                  setContacterModal({ open: true, closeFullScreenModal: null })
                }
              >
                Contacter
              </button>
            ) : null}
          </>
        ) : (
          <>
            <img
              src={logo}
              className="w-[2.00006rem] h-[2.40081rem] cursor-pointer"
              onClick={() => navigate('/')}
            />
            <FilterBarDesktopLevel2 stateLevel={2} active={'artistes'} />
            <HeaderSectionMenu />
          </>
        )}
      </div>
    </div>
  );
};

export default ArtisteHeader;
