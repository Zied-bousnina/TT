import { useState, useEffect, useRef } from 'react';
import logo from '../../assets/images/logo-placeholder.svg';
import back from '../../assets/icons/back_arrow_icon.svg';
import googleIcon from '../../assets/icons/paiement_google.svg';
import appleIcon from '../../assets/icons/paiement_apple.svg';
import visaIcon from '../../assets/icons/visa_logo.png';
import mastercard from '../../assets/icons/mastercard_logo.png';
import klarnaIcon from '../../assets/icons/klarna_icon.svg';
import ReservationConditionsModal from '../profilePageComponents/ReservationConditionsModal';
import AddCardModal from '../profilePageComponents/AddCardModal';
import PaiementDetailsModal from '../profilePageComponents/PaiementDetailsModal';
import dayjs from 'dayjs';
import { updateProject } from '../../api/services/ProjectApi';
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import ModalSpinner from '../common/ModalSpinner';

import { useNavigate } from 'react-router-dom';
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

const PaiementPersoProjectModal = ({
  onClose,
  reservationData,
  couverture,
}) => {
  const [selectedMethod, setSelectedMethod] = useState('google_pay');
  const [showConditions, setShowConditions] = useState(false);
  const [addCardModal, setAddCardModal] = useState(false);
  const [paiementDetailsModal, setPaiementDetailsModal] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipContainerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [comment, setComment] = useState('');

  const { user } = useAuth();
  const fraisService = 5.9;
  const arrhes = reservationData?.arrhes || 0;
  const total = (arrhes + fraisService).toFixed(2);

  const navigate = useNavigate();
  const shop = reservationData.shop;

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

  const handlePaiementClick = async () => {
    try {
      setIsLoading(true); // ⏳ Démarre le chargement

      const result = await updateProject({
        projectId: reservationData.projectId,
        token: user.token,
        fields: {
          shop: reservationData.shop.id,
          status: 'confirmé',
          date: reservationData.date,
          time: reservationData.time,
          comment_pay: comment,
        },
      });

      if (result.success) {
        console.log('✅ Projet mis à jour !', result.data);
        window.location.reload();
      } else {
        console.error('❌ Échec de la mise à jour', result.message);
      }
    } catch (error) {
      console.error('❌ Erreur réseau :', error);
    } finally {
      setIsLoading(false); // ✅ Stoppe le chargement dans tous les cas
    }
  };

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
      {isLoading && <ModalSpinner />}

      <div className="w-full bg-black px-6 py-3 flex justify-start">
          <button onClick={handleLogoClick}>
                  <img src={logo} alt="Retour accueil" className="w-[2rem] h-[2.4rem]" />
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
            {/* Gauche */}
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
                        {method.cards.map((card) => (
                          <div
                            key={card.id}
                            className="flex justify-between items-center cursor-pointer"
                            onClick={() => setSelectedMethod(card.id)}
                          >
                            <div className="flex gap-2 items-center">
                              <img
                                src={card.icon}
                                alt={card.label}
                                className="bg-white px-1 py-[0.31rem] rounded-md"
                              />
                              <p className="text-[#F2F2F2] text-sm">
                                {card.label}
                              </p>
                            </div>
                            <RadioCircle
                              selected={selectedMethod === card.id}
                            />
                          </div>
                        ))}
                        <button
                          className="text-white text-sm px-6 py-3 rounded-full bg-black -mt-3 w-fit"
                          onClick={() => setAddCardModal(true)}
                        >
                          Ajouter une carte
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`flex justify-between items-center w-full ${
                          method.id === 'klarna'
                            ? 'opacity-50 cursor-not-allowed'
                            : 'cursor-pointer'
                        }`}
                        onClick={() =>
                          method.id !== 'klarna' && setSelectedMethod(method.id)
                        }
                      >
                        <div className="flex gap-2 items-center">
                          <img
                            src={method.icon}
                            alt={method.name}
                            className="w-5 h-5"
                          />
                          <p className="text-[#F2F2F2] text-base font-medium">
                            {method.name}
                          </p>
                        </div>
                        <RadioCircle selected={selectedMethod === method.id} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Message et validation */}
              <div className="flex flex-col items-start p-6 rounded-[1.25rem] bg-white/5 shadow-md">
                <p className="mb-6">
                  <span className="text-white font-semibold">
                    Ajouter un message&nbsp;?
                  </span>{' '}
                  <span className="text-[rgba(242,242,242,0.5)] text-xs">
                    (optionnel)
                  </span>
                </p>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Ajoute un commentaire ou une précision : modification, placement, couleurs ..."
                  className="w-full min-h-[6rem] resize-none text-white bg-[rgba(242,242,242,0.20)] px-4 py-2.5 rounded-lg placeholder:text-[rgba(242,242,242,0.5)]"
                />
                <p className="text-[rgba(242,242,242,0.5)] text-xs mt-2">
                  Tu pourras discuter avec {reservationData.artisteName} une
                  fois ton rendez-vous confirmé.
                </p>
              </div>

              <p className="text-white text-xs text-center">
                En validant, j’accepte les{' '}
                <button
                  onClick={() => setShowConditions(true)}
                  className="font-semibold underline underline-offset-2"
                >
                  Conditions de réservation.
                </button>
              </p>

              <button
                onClick={handlePaiementClick}
                className={`flex px-6 py-3 justify-center w-full items-center gap-2 rounded-full font-medium mb-12 ${buttonStyle}`}
              >
                {buttonIcon}
                {buttonLabel}
              </button>
            </div>

            {/* Droite */}
            <div className="flex flex-col items-start w-full gap-6 p-6 rounded-[1.25rem] bg-white/5 shadow-lg">
              <div className="flex gap-[1.44rem]">
                <img
                  src={couverture}
                  className="w-[6.25rem] h-[6.25rem] object-cover rounded-[1.25rem]"
                />
                <div className="flex flex-col justify-center gap-[0.38rem]">
                  <p className="text-[#F2F2F2] text-[1.375rem] font-semibold">
                    Projet Perso
                  </p>
                  <p className="text-[#F2F2F2] text-base font-semibold">
                    {reservationData.artisteName}
                  </p>
                </div>
              </div>

              <div className="w-full bg-[#2F2F2F] rounded-xl px-6 py-4 flex justify-between text-sm">
                <div className="flex flex-col gap-2">
                  <span className="text-white/60 text-xs">Date</span>
                  <span className="text-[#F2F2F2] text-base font-semibold">
                    {reservationData.date
                      ? dayjs(reservationData.date).format('DD/MM/YYYY')
                      : '--/--/----'}
                  </span>
                  <span className="text-[rgba(242,242,242,0.5)] font-semibold">
                    {reservationData.time}
                  </span>
                </div>
                <div className="w-px h-[4.5rem] bg-[#424242]" />
                <div className="flex flex-col items-end gap-2">
                  <span className="text-[rgba(242,242,242,0.5)] text-sm">
                    Lieu
                  </span>
                  <span className="text-[#F2F2F2] text-base font-semibold">
                    {shop.name}
                  </span>
                  <span className="text-[rgba(242,242,242,0.5)] text-base font-semibold">
                    {shop.city}
                  </span>
                </div>
              </div>

              <div className="w-full bg-[#2F2F2F] rounded-xl px-6 py-4 flex justify-between text-sm">
                <div className="flex flex-col gap-2">
                  <span className="text-white/60 text-xs">Taille</span>
                  <span className="text-[#F2F2F2] font-semibold">
                    {reservationData.taille}{' '}
                    <span className="text-[0.6875em]"></span>
                  </span>
                </div>
                <div className="w-px h-[3rem] bg-[#424242]" />
                <div className="flex flex-col items-end gap-2">
                  <span className="text-[rgba(242,242,242,0.5)] text-sm">
                    Emplacement
                  </span>
                  <span className="text-[#F2F2F2] font-semibold">
                    {reservationData.emplacement}
                  </span>
                </div>
              </div>

              <div className="flex justify-between w-full items-center -mt-2">
                <div
                  className="flex flex-col gap-[0.44rem] relative"
                  ref={tooltipContainerRef}
                >
                  <p className="text-[#F2F2F2] font-semibold">Dû aujourd’hui</p>
                  <p
                    className="text-[#F2F2F2] text-xs underline cursor-pointer"
                    onClick={() => setPaiementDetailsModal(true)}
                  >
                    arrhes et frais de service
                  </p>
                  {showTooltip && (
                    <div className="absolute top-full mt-2 left-0 w-64 px-4 py-[0.62rem] rounded-2xl bg-white shadow-md text-sm text-black z-50">
                      Le tarif peut varier selon la taille et l’emplacement
                      final.
                    </div>
                  )}
                </div>
                <p className="text-[#F2F2F2] text-2xl font-semibold">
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
      {addCardModal && <AddCardModal onClose={() => setAddCardModal(false)} />}
      {paiementDetailsModal && (
        <PaiementDetailsModal
          onClose={() => setPaiementDetailsModal(false)}
          price={arrhes}
        />
      )}
    </div>
  );
};

export default PaiementPersoProjectModal;
