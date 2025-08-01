import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import MainContainerComponent from '../components/MainContainerComponent';
import BottomNavbar from '../components/BottomNavbar';
import MobileFilterOverlay from '../components/filters/MobileFilterOverlay';

const HomePage = () => {
  const [headerHeight, setHeaderHeight] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const listScrollRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const typeParam = params.get('type');

  // ✅ Efface le localStorage des filtres au montage
  useEffect(() => {
    localStorage.removeItem('filters');
    console.log('🗑️ Filtres réinitialisés dans le localStorage');
  }, []); // uniquement au montage

  // ✅ Update URL param "type"
  const updateTypeInUrl = useCallback(
    (newType) => {
      const newParams = new URLSearchParams(location.search);
      newParams.set('type', newType);
      navigate(`${location.pathname}?${newParams.toString()}`);
    },
    [location, navigate]
  );

  // ✅ Controlled state synced with URL param
  const [active, setActiveState] = useState(typeParam || 'artistes');

  const setActive = (newType) => {
    setActiveState(newType);
    updateTypeInUrl(newType);
  };

  // ✅ Handle "goto" param and URL cleaning
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const goto = params.get('goto');
    const type = params.get('type');
    const flashId = params.get('flash');

    // 👉 If "goto" param exists, use it and clean it
    if (goto) {
      setActive(goto);

      // remove the goto param
      params.delete('goto');

      // if "type" doesn't match goto, replace it with goto
      if (!type || type !== goto) {
        params.set('type', goto);
      }

      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
      return;
    }

    // Existing logic
    if (flashId) {
      setActiveState('flashs');
      return;
    }

    if (!type) {
      params.set('type', 'artistes');
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
      return;
    }

    if (['artistes', 'flashs', 'tatouages'].includes(type.toLowerCase())) {
      setActiveState(type.toLowerCase());
    }
  }, [location.search, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = showMobileFilters ? 'hidden' : 'auto';
  }, [showMobileFilters]);

  return (
    <div className="min-h-screen flex flex-col w-full relative" ref={listScrollRef}>
      <Header
        onHeightChange={setHeaderHeight}
        headerHeight={headerHeight}
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
        active={active}
        setActive={setActive}
        showMobileFilters={showMobileFilters}
        setShowMobileFilters={setShowMobileFilters}
      />

      <main className="flex-1" style={{ paddingTop: headerHeight }}>
        <MainContainerComponent
          active={active}
          setActive={setActive}
          headerHeight={headerHeight}
        />
      </main>

      {showMobileFilters && (
        <MobileFilterOverlay
          onClose={() => setShowMobileFilters(false)}
          active={active}
          setActive={setActive}
        />
      )}

      {!showMobileFilters && <Footer />}
      {!showMobileFilters && !showMobileMenu && <BottomNavbar />}
    </div>
  );
};

export default HomePage;
