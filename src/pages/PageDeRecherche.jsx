import { useState, useEffect, useRef, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import BottomNavbar from '../components/BottomNavbar';
import ResponsiveGridView from '../components/FavoriteComponents/ResponsiveGridView';
import FlashCard from '../components/FlashCard';
import TattooCard from '../components/TattooCard';
import SkeletonFlashCard from '../components/common/SkeletonFlashCard';
import { getAllArtistes } from '../api/services/ArtistesApi';
import { getAllFlashs } from '../api/services/FlashApi';
import { getAllTatouages } from '../api/services/TatouagesApi';
import ReserverFlashModal from '../components/profilePageComponents/ReserverFlashModal';
import LoginRequiredModal from '../components/LoginRequiredModal';
import PaiementModal from '../components/profilePageComponents/PaiementModal';
import ConfirmEmailModal from '../components/modals/ConfirmEmailModal';
import FullScreenTattoo from '../components/FullScreenTattoo';

const PageDeRecherche = () => {
  const [headerHeight, setHeaderHeight] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [active, setActive] = useState('artistes');
  const [isLoading, setIsLoading] = useState(true);

  const [allArtistes, setAllArtistes] = useState([]);
  const [allFlashs, setAllFlashs] = useState([]);
  const [allTatouages, setAllTatouages] = useState([]);

  const [tattooList, setTattooList] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [selectedSort, setSelectedSort] = useState('Popularité');

  const [reserverFlashModal, setReserverFlashModal] = useState(false);
  const [flashToReserve, setFlashToReserve] = useState(null);
  const [authModal, setAuthModal] = useState(false);
  const [reservationValue, setReservationValue] = useState({});
  const [paiementModal, setPaiementModal] = useState(false);
  const [whereAmI, setWhereAmI] = useState('');
  const [artistId, setArtistId] = useState('');
  const [showConfirmEmail, setShowConfirm] = useState(false);
  const [emailUserToConfirm, setEmailUserToConfirm] = useState('');
  const [postLoginAction, setPostLoginAction] = useState(null);

  const sortOptions = [
    { label: 'Popularité' },
    { label: 'Disponibilité' },
    { label: 'Note' },
  ];
  const listScrollRef = useRef(null);
  const location = useLocation();

  // === API Calls ===
  const fetchArtistes = async () => {
    setIsLoading(true);
    const res = await getAllArtistes();
    if (res.success) {
      const mapped = res.data.map((a) => ({
        id: a.id,
        name: a.name,
        user_name: a.user_name,
        location: `${a.shops?.[0]?.name || 'Studio inconnu'}, ${a.shops?.[0]?.ville || 'Ville inconnue'}`,
        rating: parseFloat(a.rate),
        reviewsCount: Math.floor(Math.random() * 100),
        tags: a.tags || [],
        badge: 'populaire',
        images: (a.tatouages || []).slice(0, 5).map((t) => t.image),
        isFavorite: false,
        type: 'artistes',
        disponibilite: a.next_availability,
      }));
      setAllArtistes(mapped);
    }
    setIsLoading(false);
  };

  const fetchFlashs = async () => {
    setIsLoading(true);
    const res = await getAllFlashs();
    if (res.success) {
      const mapped = res.data.map((f) => ({
        id: f.id,
        image: f.image,
        artistName: f.artiste_name || 'Artiste inconnu',
        tags: f.tags || [],
        isFavorite: false,
        description: f.description,
        type: 'flashs',
        city: f.shop?.city || 'Ville inconnue',
        shopName: f.shop?.name || 'Studio inconnu',
        location: `${f.shop?.name || 'Studio inconnu'}, ${f.shop?.ville || 'Ville inconnue'}`,
      }));
      setAllFlashs(mapped);
    }
    setIsLoading(false);
  };

  const fetchTatouages = async () => {
    setIsLoading(true);
    const res = await getAllTatouages();
    if (res.success) {
      const mapped = res.data.map((t) => ({
        id: t.id,
        image: t.image,
        artistName: t.artiste_name || 'Artiste inconnu',
        tags: t.tags || [],
        isFavorite: false,
        description: t.description,
        artisteId: t.artiste_id,
        type: 'tatouages',
        city: t.shop?.city,
        shopName: t.shop?.name,
      }));
      setAllTatouages(mapped);
    }
    setIsLoading(false);
  };

  // === Enregistrer les filtres + charger les données ===
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get('type');

    // 🔹 Enregistre les filtres dans le localStorage
    const filtersObject = {
      who: params.get('who') || '',
      what: params.get('what') || '',
      where: params.get('where') || '',
      when: params.get('when') || '',
      styles: params.getAll('styles') || [],
      type: type || 'flashs',
    };
    localStorage.setItem('filters', JSON.stringify(filtersObject));

    // 🔹 Charge les données
    if (type && ['artistes', 'flashs', 'tatouages'].includes(type.toLowerCase())) {
      const lowerType = type.toLowerCase();
      setActive(lowerType);

      switch (lowerType) {
        case 'artistes':
          fetchArtistes();
          break;
        case 'flashs':
          fetchFlashs();
          break;
        case 'tatouages':
          fetchTatouages();
          break;
        default:
          break;
      }
    }
  }, [location.search]);

  // === Filtrage ===
  const filteredItems = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const who = params.get('who')?.toLowerCase() || '';
    const what = params.get('what')?.toLowerCase() || '';
    const where = params.get('where')?.toLowerCase() || '';
    const when = params.get('when')?.toLowerCase() || '';
    const styles = params.getAll('styles').map((s) => s.toLowerCase());

    const applyCommonFilters = (item) => {
      const nameMatch = (item.name || item.artistName || '').toLowerCase().includes(who || what);
      const cityMatch = (item.city || item.location || '').toLowerCase().includes(where);
      const styleMatch = styles.every((style) =>
        (item.tags || []).map((t) => t.toLowerCase()).includes(style)
      );
      return nameMatch && cityMatch && styleMatch;
    };

    switch (active) {
      case 'artistes':
        return allArtistes.filter((item) => {
          const whenMatch = !when || (item.disponibilite || '').toLowerCase().includes(when);
          return applyCommonFilters(item) && whenMatch;
        });
      case 'flashs':
        return allFlashs.filter(applyCommonFilters);
      case 'tatouages':
        return allTatouages.filter(applyCommonFilters);
      default:
        return [];
    }
  }, [location.search, allArtistes, allFlashs, allTatouages, active]);

  // === UI ===
  const getGridType = () => (active === 'artistes' ? 'artists' : 'flash');
  const getLabel = () => {
    switch (active) {
      case 'flashs':
        return 'Flashs';
      case 'tatouages':
        return 'Tatouages';
      case 'artistes':
        return 'Artistes';
      default:
        return '';
    }
  };

  const reserverFlash = (flash) => {
    setFlashToReserve(flash);
    setReserverFlashModal(true);

    const params = new URLSearchParams(window.location.search);
    params.set('flash', flash.id || flash._id);
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
  };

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
        <div className="bg-grey85 w-full h-full py-8 px-9">
          <div className="flex flex-row w-full justify-between">
            <p className="text-white font-inter text-[1.125rem] font-bold">
              {getLabel()} · {filteredItems.length} résultats
            </p>

            {/* Dropdown de tri */}
            <div className="relative sort-dropdown">
              <div
                onClick={() => setShowSortDropdown((prev) => !prev)}
                className="flex flex-row items-center gap-[0.38rem] px-3 py-[0.56rem] cursor-pointer"
              >
                <p className="text-[#F2F2F2] font-inter text-[0.875rem] font-semibold underline underline-offset-2">
                  {selectedSort}
                </p>
              </div>

              {showSortDropdown && (
                <div className="absolute right-0 mt-2 w-44 z-50 flex flex-col py-2 px-2 rounded-[1.25rem] bg-black/80 backdrop-blur-[25px] shadow border border-[#303030]">
                  {sortOptions.map((option, index) => (
                    <button
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 text-left text-[#F2F2F2] font-inter text-sm rounded-md transition-colors"
                      onClick={() => {
                        setSelectedSort(option.label);
                        setShowSortDropdown(false);
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Liste des items */}
          <ResponsiveGridView
            items={isLoading ? Array(12).fill({}) : filteredItems}
            type={getGridType()}
            renderItem={(item, index) => {
              if (isLoading) return <SkeletonFlashCard key={index} />;
              if (!item || !item.type) return null;

              switch (item.type) {
                case 'flashs':
                  return (
                    <FlashCard
                      key={item.id}
                      flash={item}
                      reserverFlash={reserverFlash}
                      onRequireAuth={({ id }) => {
                        console.log('⚠️ Auth required for Flash favori:', id);
                      }}
                    />
                  );
                case 'tatouages':
                  return (
                    <FlashCard
                      key={item.id}
                      flash={item}
                      onClick={() => {
                        const filtered = filteredItems.filter((it) => it.type === 'tatouages');
                        const indexFound = filtered.findIndex((t) => t.id === item.id);
                        setTattooList(filtered);
                        setSelectedIndex(indexFound);
                      }}
                    />
                  );
                case 'artistes':
                  return <TattooCard key={item.id} artist={item} preview={true} />;
                default:
                  return null;
              }
            }}
          />
        </div>
      </main>

      {/* Footer et nav */}
      {!showMobileFilters && <Footer />}
      {!showMobileFilters && !showMobileMenu && <BottomNavbar />}

      {/* Modals */}
      {reserverFlashModal && (
        <ReserverFlashModal
          onClose={() => setReserverFlashModal(false)}
          flashToReserve={flashToReserve}
          setAuthModal={setAuthModal}
          reservationValue={reservationValue}
          setReservationValue={setReservationValue}
          setPaiementModal={setPaiementModal}
          setWhereAmI={setWhereAmI}
          setArtistId={setArtistId}
        />
      )}

      {authModal && (
        <LoginRequiredModal
          onClose={() => setAuthModal(false)}
          setEmailUserToConfirm={setEmailUserToConfirm}
          setShowConfirm={setShowConfirm}
          whereAmI={whereAmI}
          setAuthModal={setAuthModal}
          setPaiementModal={setPaiementModal}
          setArtistId={setArtistId}
          postLoginAction={postLoginAction}
        />
      )}

      {paiementModal && (
        <PaiementModal
          onClose={() => setPaiementModal(false)}
          reservationValue={reservationValue}
          artistId={artistId}
          setReserverFlashModal={setReserverFlashModal}
        />
      )}

      {showConfirmEmail && (
        <ConfirmEmailModal
          setShowConfirm={setShowConfirm}
          emailUserToConfirm={emailUserToConfirm}
          whereAmI={whereAmI}
          setPaiementModal={setPaiementModal}
          setAuthModal={setAuthModal}
          personalProjectData={{}}
        />
      )}

      {tattooList.length > 0 && selectedIndex !== null && (
        <FullScreenTattoo
          tattooList={tattooList}
          currentIndex={selectedIndex}
          setCurrentIndex={setSelectedIndex}
          onClose={() => {
            setTattooList([]);
            setSelectedIndex(null);
          }}
          artistName="Artiste"
        />
      )}
    </div>
  );
};

export default PageDeRecherche;
