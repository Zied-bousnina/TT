import React, { useState, useEffect } from 'react';
import logo from '../../assets/images/logo-placeholder.svg';
import back from '../../assets/icons/back_arrow_icon.svg';
import shareIcon from '../../assets/icons/share_icon.svg';
import FlashReservationCard from './FlashReservationCard';
import FlashAvailabilitySection from './FlashAvailabilitySection';
import { useAuth } from '../../contexts/AuthContext';
import { getFlashById } from '../../api/services/FlashApi';
import { getArtisteConfigById } from '../../api/services/ArtistesApi';

import {
  useFavourites,
  isFlashFavorite,
} from '../../contexts/FavouriteContext';

import FlashFullscreenModal from '../modals/FlashFullscreenModal';
import { useNavigate, useLocation } from 'react-router-dom';

const ReserverFlashModal = ({
  onClose,
  flashToReserve,
  setAuthModal,
  setReservationValue,
  setPaiementModal,
  setWhereAmI,
  setArtistId,
}) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedPlacement, setSelectedPlacement] = useState(null);
  const [selectedForm, setSelectedForm] = useState('emplacement');
  const [currentShopIndex, setCurrentShopIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [shopList, setShopList] = useState([]);
  const [flashDetails, setFlashDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fullscreenFlash, setFullscreenFlash] = useState(false);
  const [artisteConfig, setArtisteConfig] = useState(null);

  const { isAuthenticated } = useAuth();
  const { favouriteFlashs, toggleFlash } = useFavourites();

  const isFavorite = flashDetails
    ? isFlashFavorite(favouriteFlashs, flashDetails.id)
    : false;

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const fetchFlashAndConfig = async () => {
      if (!flashToReserve?.id) return;

      setIsLoading(true);

      const res = await getFlashById(flashToReserve.id);
      if (res.success) {
        console.log('🔍 Flash reçu :', res.data);
        setFlashDetails(res.data);
        setShopList(res.data.artistes_shops || []);
        setArtistId(res.data.artiste_id);

        if (res.data.artiste_id) {
          const configRes = await getArtisteConfigById(res.data.artiste_id);
          if (configRes.success) {
            console.log('🧩 Config artiste :', configRes.data);
            setArtisteConfig(configRes.data);
          } else {
            console.warn('⚠️ Impossible de charger la config artiste');
          }
        }
      }

      setIsLoading(false);
    };

    fetchFlashAndConfig();
    setWhereAmI('flash');
  }, [flashToReserve]);

  const handleClose = () => {
    const hasFlashParam = new URLSearchParams(location.search).has('flash');

    if (hasFlashParam) {
      const searchParams = new URLSearchParams(location.search);
      searchParams.delete('flash');

      navigate(
        {
          pathname: location.pathname,
          search: searchParams.toString(),
        },
        { replace: true }
      );
    }

    onClose();
  };

  const currentShop = shopList[currentShopIndex] || {};

  const reserveButtonClick = () => {
    const newReservation = {
      image: flashDetails?.image,
      arttistName: flashDetails.artiste_name,
      size: selectedSize,
      placement: selectedPlacement,
      flashId: flashDetails?.id,
      flashName: flashDetails?.description,
      price: flashDetails?.prix,
      date: selectedDate,
      time: selectedTime,
      shop: currentShop,
    };

    if (selectedForm === 'emplacement') {
      setSelectedForm('date');
    } else {
      setReservationValue(newReservation);
      if (!isAuthenticated) {
        setAuthModal(true);
      } else {
        setPaiementModal(true);
      }
    }
  };

  const returnButton = () => {
    if (selectedForm === 'emplacement') {
      handleClose(); // ⬅️ ici
    } else {
      setSelectedForm('emplacement');
    }

    setReservationValue({
      size: selectedSize,
      placement: selectedPlacement,
      flashId: flashDetails?.id,
      flashName: flashDetails?.description,
      price: flashDetails?.prix,
    });
  };

  const handleToggleFavorite = () => {
    if (!flashDetails?.id) return;
    if (isAuthenticated) {
      toggleFlash(flashDetails.id, !isFavorite);
    } else {
      setAuthModal(true);
    }
  };

  const renderHeartIcon = () =>
    isFavorite ? (
      <svg width="28" height="28" viewBox="0 0 44 42" fill="none">
        <path
          d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
          fill="#EF4961"
          stroke="#EF4961"
          strokeWidth="2"
        />
      </svg>
    ) : (
      <svg width="28" height="28" viewBox="0 0 44 42" fill="none">
        <path
          d="M34 16C34 12.6867 31.2013 10 27.7493 10C25.1693 10 22.9533 11.5013 22 13.644C21.0467 11.5013 18.8307 10 16.2493 10C12.8 10 10 12.6867 10 16C10 25.6267 22 32 22 32C22 32 34 25.6267 34 16Z"
          fill="black"
          fillOpacity="0.5"
          stroke="#F2F2F2"
          strokeWidth="2"
        />
      </svg>
    );

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#1A1A1A] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!flashDetails) return null;

  return (
    <div className="fixed h-full inset-0 z-40 bg-[#1A1A1A] flex flex-col items-center">
      <div className="w-full bg-black px-6 py-3 flex justify-start">
        <button onClick={() => navigate('/')}>
          {' '}
          {/* ou '/home', ou '/' selon ta route */}
          <img
            src={logo}
            alt="Retour accueil"
            className="w-[2rem] h-[2.4rem]"
          />
        </button>
      </div>

      <div className="flex flex-row gap-6 py-8 px-[6.25rem] overflow-y-auto scrollbar-hide h-full">
        <div className="flex flex-col">
          <button
            className="bg-[#252525] rounded-full p-4"
            onClick={returnButton}
          >
            <img src={back} alt="Retour" />
          </button>
        </div>

        <div className="flex flex-col gap-8 w-[34rem]">
          <div className="flex flex-row justify-between items-center">
            <p className="text-white font-inter text-[2rem] font-semibold leading-none">
              {selectedForm === 'emplacement' ? 'Flash' : 'Disponibilité'}
            </p>

            {selectedForm === 'emplacement' && (
              <div className="flex flex-row">
                <button className="flex flex-row items-center px-3 pt-2 gap-[0.38rem]">
                  <img
                    src={shareIcon}
                    alt="Partager"
                    className="w-[0.72725rem]"
                  />
                  <p className="text-[#F2F2F2] font-inter text-base font-medium underline underline-offset-2">
                    Partager
                  </p>
                </button>
                <button
                  className="flex flex-row items-center px-3 pt-2 gap-[0.38rem]"
                  onClick={handleToggleFavorite}
                >
                  {renderHeartIcon()}
                  <p className="text-[#F2F2F2] font-inter text-base font-medium underline underline-offset-2">
                    Enregistrer
                  </p>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-8 justify-between items-start w-[34rem] px-[1.875rem] pt-8 pb-4 rounded-[1.25rem] bg-white/5 shadow-[0px_12px_24px_0px_rgba(0,0,0,0.25)]">
            {selectedForm === 'emplacement' ? (
              <FlashReservationCard
                flashToReserve={flashDetails}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
                selectedPlacement={selectedPlacement}
                setSelectedPlacement={setSelectedPlacement}
                handleReservation={reserveButtonClick}
                flashDetails={flashDetails}
                setFullscreenFlash={setFullscreenFlash}
                artisteConfig={artisteConfig}
              />
            ) : (
              <FlashAvailabilitySection
                shopList={shopList}
                currentShopIndex={currentShopIndex}
                setCurrentShopIndex={setCurrentShopIndex}
                currentShop={currentShop}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
                reserveButtonClick={reserveButtonClick}
              />
            )}
          </div>
        </div>
      </div>

      {fullscreenFlash && (
        <FlashFullscreenModal
          onClose={() => setFullscreenFlash(false)}
          flash={flashToReserve}
        />
      )}
    </div>
  );
};

export default ReserverFlashModal;
