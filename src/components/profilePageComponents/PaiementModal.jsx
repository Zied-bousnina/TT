import { useState, useEffect, useRef } from 'react';
import logo from '../../assets/images/logo-placeholder.svg';
import back from '../../assets/icons/back_arrow_icon.svg';
import googleIcon from '../../assets/icons/paiement_google.svg';
import appleIcon from '../../assets/icons/paiement_apple.svg';
import visaIcon from '../../assets/icons/visa_logo.png';
import mastercard from '../../assets/icons/mastercard_logo.png';
import klarnaIcon from '../../assets/icons/klarna_icon.svg';
import aideIcon from '../../assets/icons/aide_icon.svg';
import ReservationConditionsModal from './ReservationConditionsModal';
import AddCardModal from './AddCardModal';
import PaiementDetailsModal from './PaiementDetailsModal';
import dayjs from 'dayjs';
import { getEstimationBySizeLabel } from '../../utils/flashUtils';
import { getArtisteConfigById } from '../../api/services/ArtistesApi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { reserveFlashTatouage } from '../../api/services/FlashApi';
import { getCards } from '../../api/services/BanqueApi';

const paymentMethods = [
  { id: 'apple_pay', name: 'Apple Pay', icon: appleIcon },
  { id: 'google_pay', name: 'Google Pay', icon: googleIcon },
  {
    id: 'bank_card',
    name: 'Carte bancaire',
    cards: [
      { id: 'card_1', label: 'Carte 1234', icon: visaIcon },
      { id: 'card_2', label: 'Carte 5678', icon: mastercard },
    ],
  },
  { id: 'klarna', name: 'Payer en 3 fois', icon: klarnaIcon },
];

const RadioCircle = ({ selected }) => (
  <div className="w-[1.375rem] h-[1.375rem] rounded-full bg-[#F2F2F2] flex items-center justify-center">
    {selected && <div className="w-3 h-3 rounded-full bg-black" />}
  </div>
);

const PaiementModal = ({
  onClose,
  reservationValue,
  artistId,
  setReserverFlashModal,
}) => {
  console.log(reservationValue);

  const [selectedMethod, setSelectedMethod] = useState('google_pay');
  const [showConditions, setShowConditions] = useState(false);
  const [addCardModal, setAddCardModal] = useState(false);
  const [paiementDetailsModal, setPaiementDetailsModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [artisteConfig, setArtisteConfig] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const fraisService = 5.9;
  const tooltipContainerRef = useRef(null);
  const [message, setMessage] = useState('');
  const paymentTimeoutRef = useRef(null);
  const { user } = useAuth();
  const [cards, setCards] = useState([]);
  const navigate = useNavigate();

  const handleCardAdded = (newCard) => {
    setCards((prevCards) => [...prevCards, newCard]); // ✅ on ajoute à la liste existante
    setAddCardModal(false); // on ferme la modal après ajout
  };

  useEffect(() => {
    const fetchCards = async () => {
      try {
        if (user?.token) {
          const res = await getCards(user.token);

          // Vérifie si la réponse contient "card"
          if (res?.card) {
            // Si c'est un seul objet, on le met dans un tableau
            setCards(Array.isArray(res.card) ? res.card : [res.card]);
          } else {
            setCards([]);
          }
        }
      } catch (error) {
        console.error('❌ Erreur chargement cartes bancaires :', error);
        setCards([]);
      }
    };

    fetchCards();
  }, [user]);

  useEffect(() => {
    const fetchArtisteConfig = async () => {
      try {
        setIsLoading(true);
        const response = await getArtisteConfigById(artistId);
        if (response.success) {
          setArtisteConfig(response.data);
        } else {
          console.error('Erreur API:', response.message);
        }
      } catch (error) {
        console.error('Exception API:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (artistId) fetchArtisteConfig();
  }, [artistId]);

  useEffect(() => {
    paymentTimeoutRef.current = setTimeout(
      () => {
        setReserverFlashModal(false);
        onClose();
      },
      15 * 60 * 1000
    );

    return () => {
      clearTimeout(paymentTimeoutRef.current); // nettoyage si modal fermée
    };
  }, []);

  const handlePaiement = async () => {
    clearTimeout(paymentTimeoutRef.current); // annule le timer si l'utilisateur clique

    const payload = {
      flash_id: reservationValue.flashId,
      taille: reservationValue.size,
      emplacement: reservationValue.placement,
      date: reservationValue.date,
      heure: reservationValue.time,
      shop_id: reservationValue.shop?.id,
      status: 'en attente',
      artiste_id: artistId,
      prix: artisteConfig.arrhes,
      message: message, // ✅ ici
      token: user.token,
    };

    console.log('🔔 Tentative de réservation avec :', payload);

    try {
      const response = await reserveFlashTatouage(payload);

      if (response.success) {
        console.log('✅ Réservation réussie :', response.data);
        setReserverFlashModal(false);
        onClose();
      } else {
        console.error('❌ Erreur lors de la réservation :', response.message);
        alert('Une erreur est survenue lors de la réservation.');
      }
    } catch (error) {
      console.error('❌ Exception non gérée :', error);
      alert('Erreur inconnue. Veuillez réessayer.');
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        tooltipContainerRef.current &&
        !tooltipContainerRef.current.contains(event.target)
      ) {
        setShowTooltip(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handlePopState = (event) => {
      event.preventDefault();
      onClose();
      window.history.pushState(null, '', window.location.pathname);
    };
    window.history.pushState(null, '', window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [onClose]);

  if (isLoading || !artisteConfig) {
    return (
      <div className="fixed inset-0 z-50 bg-[#1A1A1A] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const total = (artisteConfig.arrhes + fraisService).toFixed(2);

  let buttonLabel = `Payer ${total} €`;
  let buttonStyle = 'bg-[#F2F2F2] text-black';
  let buttonIcon = null;

  if (selectedMethod === 'google_pay') {
    buttonLabel = 'Pay';
    buttonStyle = 'bg-black text-white';
    buttonIcon = <img src={googleIcon} alt="Google Pay" className="w-5 h-5" />;
  } else if (selectedMethod === 'apple_pay') {
    buttonLabel = 'Pay';
    buttonStyle = 'bg-black text-white';
    buttonIcon = <img src={appleIcon} alt="Apple Pay" className="w-5 h-5" />;
  }

  const handleLogoClick = () => {
    // Vérifie si l'URI actuelle est la page d'accueil
    if (window.location.pathname === '/') {
      // Si on est déjà sur la page d'accueil, recharge la page
      window.location.reload();
    } else {
      // Sinon, navigue vers la page d'accueil
      navigate('/');
    }
  };

  return (
    <div className="fixed h-full inset-0 z-50 bg-[#1A1A1A] flex flex-col items-center">
      <div className="w-full bg-black px-6 py-3 flex justify-start">
        <button onClick={handleLogoClick}>
          <img
            src={logo}
            alt="Retour accueil"
            className="w-[2rem] h-[2.4rem]"
          />
        </button>
      </div>

      <div className="flex flex-row gap-6 py-8 px-[6.25rem] overflow-y-auto scrollbar-hide h-full">
        <div className="flex flex-col">
          <button className="bg-[#252525] rounded-full p-4" onClick={onClose}>
            <img src={back} alt="Retour" />
          </button>
        </div>

        <div className="flex flex-col gap-8">
          <p className="text-white font-inter text-[2rem] font-semibold">
            Paiement
          </p>

          <div className="flex justify-center items-start gap-8 self-stretch max-[949px]:flex-col-reverse">
            {/* Colonne gauche */}
            <div className="flex flex-col items-center gap-6 w-full self-stretch">
              {/* Méthodes de paiement */}
              <div className="flex flex-col items-start self-stretch px-6 py-3 rounded-[1.25rem] bg-white/5 shadow-md">
                {paymentMethods.map((method, index) => (
                  <div
                    key={method.id}
                    className={`w-full ${index !== paymentMethods.length - 1 ? 'border-b border-[rgba(242,242,242,0.10)]' : ''} py-4 px-2`}
                  >
                    {method.id === 'bank_card' ? (
                      <div className="flex flex-col gap-6 w-full">
                        {cards.length > 0 ? (
                          cards.map((card) => (
                            <div
                              key={card._id}
                              className="flex flex-row justify-between items-center cursor-pointer"
                              onClick={() => setSelectedMethod(card._id)}
                            >
                              <div className="flex flex-row gap-2 items-center">
                                <img
                                  src={
                                    card.card_number.startsWith('4')
                                      ? visaIcon
                                      : mastercard
                                  }
                                  alt="Card Icon"
                                  className="bg-white px-1 py-[0.31rem] rounded-md"
                                />
                                <p className="text-[#F2F2F2] font-inter text-sm">
                                  **** {card.card_number.slice(-4)}
                                </p>
                              </div>
                              <RadioCircle
                                selected={selectedMethod === card._id}
                              />
                            </div>
                          ))
                        ) : (
                          <p className="text-gray-400 text-sm italic">
                            Aucune carte enregistrée
                          </p>
                        )}

                        <button
                          className="text-white text-sm px-6 py-3 rounded-full bg-black -mt-3 w-fit"
                          onClick={() => setAddCardModal(true)}
                        >
                          Ajouter une carte
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`flex flex-row justify-between items-center w-full ${
                          method.id === 'klarna'
                            ? 'opacity-50 cursor-not-allowed'
                            : 'cursor-pointer'
                        }`}
                        onClick={() => {
                          if (method.id !== 'klarna') {
                            setSelectedMethod(method.id);
                          }
                        }}
                      >
                        <div className="flex flex-row gap-2 items-center">
                          <img
                            src={method.icon}
                            alt={method.name}
                            className="w-5 h-5"
                          />
                          <p className="text-[#F2F2F2] font-inter text-base font-medium">
                            {method.name}
                          </p>
                        </div>
                        <RadioCircle selected={selectedMethod === method.id} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Message optionnel */}
              <div className="flex flex-col items-start p-6 rounded-[1.25rem] bg-white/5 shadow-md">
                <p className="mb-6">
                  <span className="text-white font-inter text-base font-semibold">
                    Ajouter un message&nbsp;?
                  </span>{' '}
                  <span className="text-[rgba(242,242,242,0.5)] font-inter text-xs font-normal">
                    (optionnel)
                  </span>
                </p>
                <textarea
                  placeholder="Ajoute un commentaire ou une précision : modification, placement, couleurs ..."
                  className="w-full min-h-[6rem] resize-none text-white bg-[rgba(242,242,242,0.20)] px-4 py-2.5 rounded-lg placeholder:text-[rgba(242,242,242,0.5)]"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />

                <p className="text-[rgba(242,242,242,0.5)] font-inter text-xs font-normal mt-2">
                  Tu pourras discuter avec {reservationValue.arttistName} une
                  fois ton rendez-vous confirmé.
                </p>
              </div>

              <p className="text-white text-center font-inter text-xs font-normal">
                En validant, j’accepte les{' '}
                <button
                  onClick={() => setShowConditions(true)}
                  className="font-semibold underline underline-offset-2"
                >
                  Conditions de réservation.
                </button>
              </p>

              <button
                onClick={handlePaiement}
                className={`flex px-6 py-3 justify-center items-center gap-2 self-stretch rounded-full font-inter text-base font-medium mb-12 ${buttonStyle}`}
              >
                {buttonIcon}
                {buttonLabel}
              </button>
            </div>

            {/* Colonne droite : détails flash */}
            <div className="flex flex-col items-start w-full gap-6 p-6 rounded-[1.25rem] bg-white/5 shadow-[0_6px_16px_0_rgba(0,0,0,0.12)]">
              <div className="flex flex-row gap-[1.44rem]">
                <img
                  src={reservationValue.image}
                  className="w-[6.25rem] h-[6.25rem] object-cover aspect-square rounded-[1.25rem]"
                />
                <div className="flex flex-col justify-center w-full gap-[0.38rem]">
                  <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-none">
                    Flash
                  </p>
                  <p className="text-[#F2F2F2] font-inter text-base font-semibold leading-none">
                    {reservationValue.arttistName}
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#2F2F2F] rounded-xl px-6 py-4 flex justify-between items-center text-sm">
                <div className="flex-1 flex flex-col gap-2">
                  <span className="text-white/60 text-xs">Date</span>
                  <span className="text-[#F2F2F2] font-inter text-base font-semibold leading-none mt-0.5">
                    {reservationValue?.date
                      ? dayjs(reservationValue.date).format('DD/MM/YYYY')
                      : '--/--/----'}
                  </span>
                  <span className="text-[rgba(242,242,242,0.5)] text-start font-inter text-base font-semibold leading-none mt-0.5">
                    {reservationValue.time}
                  </span>
                </div>
                <div className="w-px h-[4.5rem] mx-4 bg-[#424242]" />
                <div className="flex-1 flex flex-col pl-3 items-end gap-2">
                  <span className="text-[rgba(242,242,242,0.5)] text-right font-inter text-sm font-normal leading-none">
                    Lieu
                  </span>
                  <span className="text-[#F2F2F2] text-right font-inter text-base font-semibold leading-none">
                    {reservationValue.shop.name}
                  </span>
                  <span className="text-[rgba(242,242,242,0.5)] text-right font-inter text-base font-semibold leading-none mt-0.5">
                    {reservationValue.shop.city}
                  </span>
                </div>
              </div>

              <div className="w-full bg-[#2F2F2F] rounded-xl px-6 py-4 flex justify-between items-center text-sm">
                <div className="flex-1 flex flex-col gap-2">
                  <span className="text-white/60 text-xs">Taille</span>
                  <span className="text-[#F2F2F2] font-inter font-semibold leading-none text-[1rem]">
                    {reservationValue.size}{' '}
                    <span className="text-[0.6875em]">(10 - 15 cm)</span>
                  </span>
                </div>
                <div className="w-px h-[3rem] mx-4 bg-[#424242]" />
                <div className="flex-1 flex flex-col pl-3 items-end gap-2">
                  <span className="text-[rgba(242,242,242,0.5)] text-right font-inter text-sm font-normal leading-none">
                    Emplacement
                  </span>
                  <span className="text-[#F2F2F2] text-right font-inter text-base font-semibold leading-none">
                    {reservationValue.placement}
                  </span>
                </div>
              </div>

              <div className="flex flex-row justify-between w-full">
                <div className="flex flex-row gap-1 items-center">
                  <p className="text-white font-inter text-[1rem] font-semibold leading-normal">
                    Estimation
                  </p>
                  <img
                    src={aideIcon}
                    alt=""
                    onClick={() => setShowTooltip((prev) => !prev)}
                  />
                </div>
                <p className="text-[#F2F2F2] text-right font-inter text-base font-semibold leading-none">
                  {getEstimationBySizeLabel(
                    reservationValue.size,
                    reservationValue.price
                  )}
                </p>
              </div>

              <div className="flex flex-row justify-between w-full items-center -mt-2">
                <div
                  className="flex flex-col gap-[0.44rem] relative"
                  ref={tooltipContainerRef}
                >
                  <p className="text-[#F2F2F2] font-inter text-base font-semibold">
                    Dû aujourd’hui
                  </p>
                  <p
                    className="text-[#F2F2F2] font-inter text-xs font-normal underline cursor-pointer"
                    onClick={() => setPaiementDetailsModal(true)}
                  >
                    arrhes et frais de service
                  </p>

                  {/* Tooltip */}
                  {showTooltip && (
                    <div className="absolute top-full mt-2 left-0 w-64 px-4 py-[0.62rem] rounded-2xl bg-white shadow-md text-sm text-black z-50">
                      Le tarif peut varier selon la taille et l’emplacement
                      final.
                    </div>
                  )}
                </div>
                <p className="text-[#F2F2F2] text-right font-inter text-2xl font-semibold">
                  {total} €
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showConditions && (
        <ReservationConditionsModal onClose={() => setShowConditions(false)} />
      )}
      {addCardModal && (
        <AddCardModal
          onClose={() => setAddCardModal(false)}
          user={user}
          onCardAdded={(newCard) => setCards((prev) => [...prev, newCard])}
        />
      )}
      {paiementDetailsModal && (
        <PaiementDetailsModal
          onClose={() => setPaiementDetailsModal(false)}
          price={artisteConfig.arrhes}
        />
      )}
    </div>
  );
};

export default PaiementModal;
