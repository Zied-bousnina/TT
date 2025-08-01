import React, { useEffect, useState } from 'react';

const PagesBottomNavBar = ({ scrollTargetRef, page }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 744);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 744);
    };

    const handleScroll = () => {
      if (!scrollTargetRef?.current) return;
      const el = scrollTargetRef.current;
      const scrollTop = el.scrollTop;
      const scrollHeight = el.scrollHeight;
      const clientHeight = el.clientHeight;

      const isAtTop = scrollTop <= 0;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;

      if (isAtTop || isAtBottom) {
        setIsVisible(true);
      } else if (scrollTop > lastScrollTop) {
        setIsVisible(false); // scrolling down
      } else {
        setIsVisible(true); // scrolling up
      }

      setLastScrollTop(scrollTop);
    };

    const scrollEl = scrollTargetRef?.current;
    if (scrollEl) scrollEl.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      if (scrollEl) scrollEl.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [lastScrollTop, scrollTargetRef]);

  if (!isMobile) return null;

  const buttons = [
    { key: 'home', label: 'Accueil', icon: '🏠' },
    { key: 'search', label: 'Recherche', icon: '🔍' },
    { key: 'add', label: 'Ajouter', icon: '➕' },
    { key: 'projects', label: 'Projets', icon: '📁' },
    { key: 'profile', label: 'Profil', icon: '👤' },
  ];

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-20 bg-[#111] border-t border-white/10 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex justify-around items-center h-16 text-white text-sm">
        {buttons.map((btn) => (
          <button
            key={btn.key}
            onClick={() => {}}
            className={`flex flex-col items-center justify-center ${
              page === btn.key ? 'text-white font-semibold' : 'text-white/60'
            }`}
          >
            <span>{btn.icon}</span>
            <span className="text-xs">{btn.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PagesBottomNavBar;
