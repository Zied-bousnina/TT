import React, { useState, useEffect } from 'react';
import FlashCard from '../components/FlashCard';
import TattooCard from '../components/TattooCard';
import SkeletonFlashCard from '../components/common/SkeletonFlashCard';
import ResponsiveGridView from '../components/FavoriteComponents/ResponsiveGridView';
import { useFilters } from '../contexts/FiltersContext';
import ReserverFlashModal from '../components/profilePageComponents/ReserverFlashModal';
import LoginRequiredModal from '../components/LoginRequiredModal';
import PaiementModal from '../components/profilePageComponents/PaiementModal';
import ConfirmEmailModal from '../components/modals/ConfirmEmailModal';
import { getFlashById } from '../api/services/FlashApi';
import { useSearchParams } from 'react-router-dom';
import FullScreenTattoo from '../components/FullScreenTattoo';

const SearchPage = () => {
  const { filters } = useFilters();
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState([]);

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

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [tattooList, setTattooList] = useState([]);

  const [searchParams] = useSearchParams();
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const sortOptions = [
    { label: 'Popularité' },
    { label: 'Disponibilité' },
    { label: 'Note' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const result = logFiltersToApi();
      setItems(result);
      setIsLoading(false);
    };
    fetchData();
  }, [filters]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.sort-dropdown')) {
        setShowSortDropdown(false);
      }
    };
    const handleScroll = () => setShowSortDropdown(false);

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const flashId = searchParams.get('flash');
    if (!flashId) return;

    const fetchFlashById = async () => {
      try {
        const res = await getFlashById(flashId);
        if (res.success) {
          setFlashToReserve(res.data);
          setReserverFlashModal(true);
        } else {
          console.error('❌ Flash non trouvé ou erreur API :', res.message);
        }
      } catch (e) {
        console.error('❌ Erreur inattendue en récupérant le flash :', e);
      }
    };

    fetchFlashById();
  }, []);

  const reserverFlash = (flash) => {
    setFlashToReserve(flash);
    setReserverFlashModal(true);
    const params = new URLSearchParams(window.location.search);
    params.set('flash', flash.id || flash._id);
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
  };

  const getLabel = () => {
    switch (filters.type) {
      case 'flashs': return 'Flashs';
      case 'artistes': return 'Artistes';
      case 'tatouages': return 'Tatouages';
      default: return 'Résultats';
    }
  };

  const getGridType = () => {
    if (filters.type === 'flashs') return 'flash';
    if (filters.type === 'tatouages') return 'tattoo';
    return 'artiste';
  };

  const itemCount = isLoading ? 0 : items.length;

  return (
    <div className="min-h-screen text-white px-9 py-8 bg-[#1A1A1A] flex flex-col gap-[1.19rem]">
      {/* Header */}
      <div className="flex flex-row justify-between items-center">
        <p className="text-white font-inter text-[1.125rem] font-bold leading-normal">
          {`${getLabel()} · ${itemCount} résultats`}
        </p>

        <div className="relative sort-dropdown">
          <div
            onClick={() => setShowSortDropdown((prev) => !prev)}
            className="flex flex-row items-center gap-[0.38rem] px-3 py-[0.56rem] cursor-pointer"
          >
            <p className="text-[#F2F2F2] font-inter text-[0.875rem] font-semibold leading-normal underline underline-offset-2">
              Popularité
            </p>
          </div>

          {showSortDropdown && (
            <div className="absolute right-0 mt-2 w-44 z-50 flex flex-col py-2 px-2 rounded-[1.25rem] bg-black/80 backdrop-blur-[25px] shadow border border-[#303030]">
              {sortOptions.map((option, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 text-left text-[#F2F2F2] font-inter text-sm rounded-md transition-colors"
                  onClick={() => {
                    setShowSortDropdown(false);
                    console.log('Tri par :', option.label);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Liste des résultats */}
      <ResponsiveGridView
        items={isLoading ? Array(12).fill({}) : items}
        type={getGridType()}
        renderItem={(item, index) => {
          if (isLoading) return <SkeletonFlashCard key={index} />;

          if (item.type === 'flashs' || filters.type === 'flashs') {
            return (
              <FlashCard
                key={item.id}
                flash={item}
                reserverFlash={reserverFlash}
                onRequireAuth={({ id }) => {
                  setAuthModal(true);
                  setEmailUserToConfirm('');
                  setWhereAmI('likeFlash');
                  setPostLoginAction(() => () => {
                    console.log('✅ Action post-login : favori Flash', id);
                  });
                }}
              />
            );
          }

          if (item.type === 'artistes' || filters.type === 'artistes') {
            return <TattooCard key={item.id} artist={item} preview={true} />;
          }

          if (item.type === 'tatouages' || filters.type === 'tatouages') {
            return (
              <FlashCard
                key={item.id}
                flash={item}
                onClick={() => {
                  const filteredTattooList = items.filter(
                    (it) => it.type === 'tatouages' || filters.type === 'tatouages'
                  );
                  const index = filteredTattooList.findIndex((t) => t.id === item.id);
                  setTattooList(filteredTattooList);
                  setSelectedIndex(index);
                }}
              />
            );
          }

          return null;
        }}
      />

      {/* Modal plein écran pour tatouages */}
      {selectedIndex !== null && tattooList.length > 0 && (
        <FullScreenTattoo
          tattooList={tattooList}
          currentIndex={selectedIndex}
          setCurrentIndex={setSelectedIndex}
          onClose={() => {
            setSelectedIndex(null);
            setTattooList([]);
          }}
          artistName={tattooList[selectedIndex]?.artistName || ''}
        />
      )}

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
          personalProjectData={{}} // à ajuster si nécessaire
        />
      )}
    </div>
  );
};

export default SearchPage;
