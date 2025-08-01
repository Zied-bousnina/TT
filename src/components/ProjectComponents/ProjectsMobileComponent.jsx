import React, { useState, useRef, useEffect } from 'react';
import ProjectsNavbar from './ProjectsNavbar';
import ProjectCard from './ProjectCard';
import notFoundImg from '../../assets/icons/chat_not_found_icon.svg';
import BottomNavbar from '../BottomNavbar';

const filters = ['Tous', 'En Cours', 'Terminés'];

const ProjectsMobileComponent = ({
  projects,
  setSelectedProject,
  onProjectSelect,
}) => {
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeFilters, setActiveFilters] = useState(['Tous']);
  const [hasAutoSelected, setHasAutoSelected] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const scrollRef = useRef(null);
  const listScrollRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX + scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    scrollRef.current.scrollLeft = startX - e.pageX;
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX + scrollRef.current.scrollLeft);
  };
  const handleTouchMove = (e) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollLeft = startX - e.touches[0].clientX;
  };
  const handleTouchEnd = () => setIsDragging(false);

  const toggleFilter = (filter) => {
    if (filter === 'Archivés') {
      setActiveFilters((prev) =>
        prev.includes('Archivés') ? ['Tous'] : ['Archivés']
      );
    } else {
      setActiveFilters([filter]);
    }
  };

  const filteredProjects = projects.filter((project) => {
    const name = project.artiste?.name || '';
    const matchesSearch = name.toLowerCase().includes(searchText.toLowerCase());

    const status = project.status?.toLowerCase();
    const mainFilter = activeFilters[0];

    const isEnCours = ['en attente', 'accepté', 'décliné'].includes(status);
    const isTerminé = status === 'terminé';

    if (mainFilter === 'Terminés' && !isTerminé) return false;
    if (mainFilter === 'En Cours' && !isEnCours) return false;

    return matchesSearch;
  });

  useEffect(() => {
    const isDesktop = window.innerWidth > 744;
    if (isDesktop && !hasAutoSelected && filteredProjects.length > 0) {
      setSelectedProject(filteredProjects[0]);
      setHasAutoSelected(true);
    }
  }, [filteredProjects, setSelectedProject, hasAutoSelected]);

  return (
    <div className="relative bg-black text-white w-full mx-auto flex flex-col h-[100dvh]">
      <div className="sticky top-0 z-10 bg-black">
        <ProjectsNavbar
          searchActive={searchActive}
          setSearchActive={setSearchActive}
          searchText={searchText}
          setSearchText={setSearchText}
        />
        {!searchActive && (
          <div
            className="overflow-x-scroll scrollbar-hide px-4"
            style={{ WebkitOverflowScrolling: 'touch' }}
            ref={scrollRef}
          >
            <div
              className="flex flex-nowrap gap-2 py-2"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {filters.map((tab) => (
                <button
                  key={tab}
                  onClick={() => toggleFilter(tab)}
                  className={`text-white text-center font-inter text-[0.75rem] font-normal leading-none py-[0.8125rem] px-4 rounded-full whitespace-nowrap ${
                    activeFilters.includes(tab) ? 'bg-[#444444]' : 'bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        ref={listScrollRef}
        className={`bg-black pt-4 pb-20 px-3 ${
          filteredProjects.length > 0
            ? 'flex-1 overflow-y-auto scrollbar-hide'
            : 'h-[100dvh] overflow-hidden'
        }`}
      >
        {filteredProjects.length > 0 ? (
          <div className="grid justify-items-center gap-x-6 gap-y-6 grid-cols-1 [@media(min-width:550px)]:grid-cols-2 [@media(min-width:715px)]:grid-cols-1">
            {filteredProjects
              .slice()
              .reverse()
              .map((project) => {
                return (
                  <ProjectCard
                    key={project._id}
                    projectModel={{
                      id: project._id,
                      image: project.images?.[0],
                      status: project.status,
                      name: project.artiste?.name,
                      shop: project.artiste?.shops?.[0]?.name,
                      city: project.artiste?.shops?.[0]?.ville,
                      date: project.date,
                      estimation: project.estimation,
                      type: project.type || 'Personnalisé',
                      isArchived: false,
                      lat: project.artiste?.shops?.[0]?.lat,
                      lng: project.artiste?.shops?.[0]?.lng,
                      couverture: project.couverture,
                    }}
                    onClick={() => onProjectSelect(project)}
                  />
                );
              })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center mt-20 text-center px-4">
            <img src={notFoundImg} alt="no results" className="w-36 mb-4" />
            <p className="text-white font-[600] text-sm mb-1">
              Aucun projet trouvé
            </p>
            <p className="text-white/60 text-sm">
              {searchText
                ? 'Aucun résultat ne correspond à votre recherche.'
                : 'Aucun projet ne correspond au filtre sélectionné.'}
            </p>
          </div>
        )}
      </div>

      <BottomNavbar scrollTargetRef={listScrollRef} />
    </div>
  );
};

export default ProjectsMobileComponent;
