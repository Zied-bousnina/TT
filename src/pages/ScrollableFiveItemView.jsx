import React, { useRef, useEffect, useState } from 'react';

import nextWhite from '../assets/icons/next_flash_white_icon.svg';
import previousWhite from '../assets/icons/previous-flash-white icon.svg';
import nextGrey from '../assets/icons/next_flash_grey_icon.svg';
import previousGrey from '../assets/icons/previous_flash_grey_icon.svg';

const ScrollableFiveItemView = ({
  title,
  items,
  renderItem,
  onVoirPlus,
  type = 'tatouage',
}) => {
  const scrollContainerRef = useRef(null);
  const [itemWidth, setItemWidth] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 744);

  const calculateItemWidth = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const totalWidth = container.offsetWidth;
    const screenWidth = window.innerWidth;
    let itemsPerView = 1;

    if (screenWidth > 1640) itemsPerView = 5;
    else if (screenWidth > 1128) itemsPerView = 4.13;
    else if (screenWidth > 950) itemsPerView = 3.15;
    else if (screenWidth > 745) itemsPerView = 2.1;
    else if (screenWidth > 375) itemsPerView = 1.2;
    else if (screenWidth < 375) itemsPerView = 1.5;

    const totalGap = (itemsPerView - 1) * 16;
    const width = (totalWidth - totalGap) / itemsPerView;

    const adjustedWidth = screenWidth < 744 ? width * 0.9 : width;
    setItemWidth(adjustedWidth);
  };

  const updateScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const epsilon = 5;

    setAtStart(scrollLeft <= epsilon);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - epsilon);
  };

  const scrollByItem = (direction) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: direction * (itemWidth + 16),
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const handleResize = () => {
      calculateItemWidth();
      setIsDesktop(window.innerWidth >= 744);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollPosition);
    }

    updateScrollPosition();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (container) {
        container.removeEventListener('scroll', updateScrollPosition);
      }
    };
  }, [itemWidth]);

  return (
    <div className="w-full flex flex-col gap-[1rem]">
      {/* Header */}
      <div className="w-full flex justify-between items-center pl-9">
        {title && (
          <button
            onClick={onVoirPlus}
            className="text-white font-inter text-[1.125rem] font-bold leading-none hover:underline flex flex-row items-center gap-[0.5rem]"
          >
            <p>{`${title} `}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="7"
              height="12"
              viewBox="0 0 7 12"
              fill="none"
            >
              <path
                d="M1 10.5L3.25 8.25L5.5 6L1 1.5"
                stroke="#F2F2F2"
                stroke-width="2"
              />
            </svg>
          </button>
        )}

        {isDesktop && (
          <div className="flex gap-[0.38rem]">
            <button onClick={() => scrollByItem(-1)} disabled={atStart}>
              <img
                src={atStart ? previousGrey : previousWhite}
                alt="Précédent"
                className="w-6 h-6"
              />
            </button>
            <button onClick={() => scrollByItem(1)} disabled={atEnd}>
              <img
                src={atEnd ? nextGrey : nextWhite}
                alt="Suivant"
                className="w-6 h-6"
              />
            </button>
          </div>
        )}
      </div>

      {/* Scrollable list */}
      <div
        className="w-full overflow-x-auto scroll-smooth scrollbar-hide"
        ref={scrollContainerRef}
      >
        <div className="flex flex-row gap-4 w-max transition-all duration-300 px-9">
          {items.map((item, index) => (
            <div
              key={index}
              className={`shrink-0 flex items-center justify-center ${
                type === 'tatouage' ? 'aspect-[307.2/384]' : 'aspect-[1/1]'
              }`}
              style={{ width: `${itemWidth}px` }}
            >
              {renderItem(item)}
            </div>
          ))}

          {/* Voir plus */}
          <div
            className="flex items-center justify-center cursor-pointer group px-5"
            onClick={onVoirPlus}
          >
            <span className="text-[#F2F2F2] text-[1rem] font-semibold leading-none underline font-roboto group-hover:opacity-80 transition">
              Voir plus
            </span>
          </div>

          {/* Marge droite finale */}
          <div className="shrink-0 min-w-[1px] mr-9" />
        </div>
      </div>
    </div>
  );
};

export default ScrollableFiveItemView;
