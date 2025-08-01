import React, { useState } from 'react';
import addImagenew from '../../assets/icons/add_image_new.svg';
import cancelIcon from '../../assets/icons/cancel_icon.svg';
import calendarGrey from '../../assets/icons/calendar_grey_icon.svg';
import euroIcon from '../../assets/icons/euro_icon.svg';
import chackMarkIcon from '../../assets/icons/check_mark_icon.svg';
import MapView from '../MapView';
import CancelProjectModal from '../modals/CancelProjectModal';
import ReviewModal from '../modals/ReviewModal';
import CouvertureImageModal from '../modals/CouvertureImageModal';
import ValidateShopAndDateModal from './ValidateShopAndDateModal';
import PaiementPersoProjectModal from './PaiementPersoProjectModal';
import ratingStarSelected from '../../assets/icons/rating_star_selected.svg';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
dayjs.locale('fr'); // pour "Lun." au lieu de "Mon."

const ProjectDetailsComponent = ({ selectedProject }) => {
  console.log('HVH ', selectedProject);

  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showCouvertureModal, setShowCouvertureModal] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [showPaiementPersoProjectModal, setShowPaiementPersoProjectModal] =
    useState(false);
  const navigate = useNavigate();

  const [note, setNote] = useState(selectedProject?.note || null);
  const [commentaire, setCommentaire] = useState(
    selectedProject?.commentaire || ''
  );

  const [reservationData, setReservationData] = useState({});

  // Si aucun projet sélectionné
  if (!selectedProject) {
    return (
      <div
        className="relative w-full h-full flex flex-col items-center justify-center bg-[#1a1a1a]"
        style={{
          backgroundImage: `url('/bg_logo_icon_projects.svg')`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100px 100px',
          backgroundPosition: 'center',
        }}
      />
    );
  }

  const {
    images = [],
    description = 'Aucune description',
    taille = 'Non spécifiée',
    emplacement = 'Non spécifié',
    artiste = {},
  } = selectedProject;

  const {
    name: artistName = 'Artiste inconnu',
    avatar = '',
    shops = [],
  } = artiste || {};

  // ✅ On prend le premier shop de l’artiste
  const firstShop = shops[0] || {};

  console.log('le shop a selectionner est :', selectedProject.shop);

  const {
    name: shopName = 'Nom du shop',
    ville = 'Ville inconnue',
    images: shopImages = [],
    lat = 48.8566,
    lng = 2.3522,
  } = firstShop;

  const getStatusUI = (status, artistName) => {
    switch (status) {
      case 'en attente':
        return {
          color: '#FF8800',
          label: 'En attente',
          message: `${artistName} a bien reçu ta demande, tu seras notifié dès qu’il aura répondu.`,
        };
      case 'accepté':
        return {
          color: '#198038',
          label: 'Projet accepté',
          message: `${artistName} a accepté ton projet. Tu peux choisir une date et booker ton rendez-vous.`,
        };
      case 'confirmé':
        return {
          color: '#198038',
          label: 'Rendez-vous confirmé',
          message: `${artistName} Lorem ipsum dolor sit amet conseguit viae. Lorem ipsum dolor sit amet conseguir.`,
        };
      case 'annulé':
        return {
          color: '#FF3B30',
          label: 'Rendez-vous annulé',
          message: `Lorem ipsum dolor sit amet conseguit viae. Lorem ipsum dolor sit amet conseguir.`,
        };
      case 'decliné':
        return {
          color: '#FF3B30',
          label: 'Projet décliné',
          message: `WORK IN PROGRESS`,
        };
      case 'terminé':
        return {
          color: '#F2F2F2',
          label: 'Séance terminée',
          message: `${artistName} Lorem ipsum dolor sit amet conseguit viae. Lorem ipsum dolor sit amet conseguir.`,
        };
      default:
        return {
          color: '#808080',
          label: 'Statut inconnu',
          message: `Statut du projet non reconnu.`,
        };
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center text-white bg-[#1A1A1A] overflow-hidden">
      <div className="h-screen overflow-auto p-6 text-white scrollbar-hide">
        <div className="flex flex-col-reverse lg:flex-row gap-6 max-w-4xl mx-auto justify-center">
          {/* 📘 Partie gauche */}
          <div className="flex flex-col gap-8 p-4 rounded-lg max-w-[30.5rem] w-full">
            <p className="text-white font-inter text-[1.375rem] font-semibold leading-normal">
              Détails du projet
            </p>

            {/* 📸 Images */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`image-${idx}`}
                    className="w-full aspect-square object-cover rounded-[0.9375rem]"
                  />
                ))}
              </div>
            )}

            {/* 📝 Description */}
            <div className="flex flex-col gap-3">
              <p className="text-white font-inter text-[1.125rem] font-semibold">
                Description
              </p>
              <p>{description}</p>
            </div>

            {/* 📏 Emplacement et Taille */}
            <div className="flex flex-row w-fit gap-8">
              <div className="flex flex-col gap-3">
                <p className="text-white font-inter text-[1.125rem] font-semibold">
                  Emplacement
                </p>
                <div className="px-3 py-1 bg-[#414141] w-fit rounded-full">
                  <p className="text-white font-inter text-base font-medium">
                    {emplacement}
                  </p>
                </div>
              </div>
              <div className="h-full bg-[#303030] w-px" />
              <div className="flex flex-col gap-3">
                <p className="text-white font-inter text-[1.125rem] font-semibold">
                  Taille
                </p>
                <div className="px-3 py-1 bg-[#414141] w-fit rounded-full">
                  <p className="text-white font-inter text-base font-medium">
                    {taille}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#303030] h-px w-full rounded-full" />

            {/* 📍 Adresse & Map */}
            {!['en attente', 'accepté', 'decliné', 'annulé'].includes(
              selectedProject.status
            ) && (
              <>
                <div className="flex flex-col gap-6">
                  <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold">
                    Adresse
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-[#F2F2F2] font-inter text-[1rem] font-bold">
                      {selectedProject.shop.name}
                    </p>
                    <p className="text-[rgba(242,242,242,0.5)] font-rubik text-[0.875rem]">
                      {selectedProject.shop.city}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {(shopImages || []).map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`shop-img-${idx}`}
                        className="w-full aspect-square object-cover rounded-[0.9375rem]"
                      />
                    ))}
                  </div>

                  <MapView
                    lat={selectedProject.shop?.lat || 48.8566}
                    lng={selectedProject.shop?.lng || 2.3522}
                    label={selectedProject.shop?.city || 'Paris'}
                  />

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedProject.shop?.lat},${selectedProject.shop?.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit bg-black text-white text-sm font-semibold py-[0.88rem] px-6 rounded-full"
                  >
                    Obtenir l’itinéraire
                  </a>
                </div>

                <div className="bg-[#303030] h-px w-full rounded-full" />
              </>
            )}

            {/* ⚙️ Options */}
            <div className="flex flex-col gap-6">
              <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold">
                Options
              </p>
              <div className="flex flex-col">
                <div
                  className="flex items-center gap-4 py-[0.84rem] cursor-pointer"
                  onClick={() => setShowCouvertureModal(true)}
                >
                  <img src={addImagenew} alt="" />
                  <p>Modifier la couverture</p>
                </div>
                {selectedProject.status !== 'annulé' && (
                  <div
                    className="flex items-center gap-4 py-[0.84rem] cursor-pointer"
                    onClick={() => setShowCancelModal(true)}
                  >
                    <img src={cancelIcon} alt="" />
                    <p>Annuler la demande</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 📕 Partie droite */}
          <div className="w-full h-fit bg-[#252525] p-6 rounded-[1.25rem] self-start lg:sticky lg:top-0 max-w-[18.5rem] flex flex-col gap-6">
            {/* Artiste */}
            <div className="flex gap-3">
              <img
                src={avatar}
                alt="avatar"
                className="w-[3.125rem] h-[3.125rem] rounded-full object-cover"
              />
              <div className="flex flex-col justify-between">
                <p className="text-[#F2F2F2] font-inter text-[1.125rem] font-bold">
                  {artistName}
                </p>
                <p className="text-[rgba(242,242,242,0.5)] font-rubik text-[0.875rem]">
                  {shopName}, {ville}
                </p>
              </div>
            </div>

            {/* Estimations */}
            {selectedProject.status !== 'decliné' && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <img src={calendarGrey} alt="" className="w-6 h-6" />
                  <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold">
                    {selectedProject.date && selectedProject.time
                      ? `${dayjs(selectedProject.date).format('ddd DD/MM')} - ${selectedProject.time}`
                      : 'rendez-vous à définir'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img src={euroIcon} alt="" className="w-6 h-6" />
                  {selectedProject.status !== 'en attente' &&
                  selectedProject.estimation ? (
                    <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold">
                      {selectedProject.estimation} €
                    </p>
                  ) : (
                    <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold">
                      en attente d’estimation
                    </p>
                  )}
                </div>

                {!['en attente', 'accepté'].includes(
                  selectedProject.status
                ) && (
                  <div className="flex items-center gap-2">
                    <img src={chackMarkIcon} alt="" className="w-6 h-6" />
                    <p className="font-inter">
                      <span className="text-white text-[1rem] font-semibold">
                        {selectedProject.arrhes} €
                      </span>{' '}
                      <span className="text-white/50 text-[0.875rem] font-normal">
                        réglés
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Statut */}
            {selectedProject.status === 'terminé' && note && commentaire ? (
              <div className="flex gap-2.5">
                <div
                  className="w-[0.5rem] rounded-full self-stretch"
                  style={{ backgroundColor: 'white' }}
                />
                <div className="flex flex-col gap-2">
                  <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold leading-[1.5rem]">
                    Séance terminée
                  </p>
                  <div className="flex gap-[2px]">
                    {[...Array(note)].map((_, i) => (
                      <img
                        key={i}
                        src={ratingStarSelected}
                        alt="star"
                        className="w-[1rem] h-[1rem]"
                      />
                    ))}
                  </div>
                  <p className="text-[rgba(242,242,242,0.5)] font-inter text-[0.875rem] font-normal leading-[1rem] tracking-[0.025rem]">
                    Commentaire : {commentaire}
                  </p>
                </div>
              </div>
            ) : (
              (() => {
                const { color, label, message } = getStatusUI(
                  selectedProject.status,
                  artistName
                );

                return (
                  <div className="flex gap-2.5">
                    <div
                      className="w-[0.75rem] rounded-full self-stretch"
                      style={{ backgroundColor: color }}
                    />
                    <div className="flex flex-col gap-2">
                      <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold leading-[1.5rem]">
                        {label}
                      </p>
                      <p className="text-[rgba(242,242,242,0.5)] font-inter text-[0.875rem] leading-[1rem]">
                        {message}
                      </p>
                    </div>
                  </div>
                );
              })()
            )}

            <div className="flex flex-col gap-4 w-full">
              {selectedProject?.status === 'accepté' && (
                <button
                  onClick={() => setShowValidationModal(true)}
                  className="px-4 py-3 rounded-[1.875rem] bg-[#F2F2F2] text-[#000000] font-inter text-[1rem] font-medium flex items-center gap-[0.38rem] justify-center"
                >
                  Prendre rendez-vous
                </button>
              )}
              {selectedProject?.status === 'terminé' &&
                !(commentaire && note) && (
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="px-4 py-3 rounded-[1.875rem] bg-[#F2F2F2] text-[#000000] font-inter text-[1rem] font-medium flex items-center gap-[0.38rem] justify-center"
                  >
                    Laisser un avis
                  </button>
                )}

              <button
                onClick={() => {
                  navigate('/chats', {
                    state: {
                      createConversation: true,
                      receiverId: selectedProject.artiste.user_id,
                      name: selectedProject.artiste.name,
                      avatar: selectedProject.artiste.avatar,
                      artisteId: selectedProject.artiste.id,
                    },
                  });
                }}
                className="px-4 py-3 rounded-[1.875rem] bg-[#444444] text-[#F2F2F2] font-inter text-[1rem] font-medium flex items-center gap-[0.38rem] justify-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.804 21.644C5.1987 21.715 5.59897 21.7505 6 21.75C7.26747 21.7517 8.50959 21.395 9.583 20.721C10.357 20.903 11.167 21 12 21C17.322 21 21.75 17.03 21.75 12C21.75 6.97 17.322 3 12 3C6.678 3 2.25 6.97 2.25 12C2.25 14.409 3.275 16.587 4.924 18.192C5.156 18.418 5.201 18.62 5.178 18.735C5.05442 19.3571 4.77426 19.9373 4.364 20.421C4.27883 20.5215 4.22165 20.6428 4.19823 20.7724C4.17481 20.9021 4.18596 21.0357 4.23057 21.1597C4.27518 21.2836 4.35167 21.3937 4.45233 21.4787C4.553 21.5638 4.67429 21.6208 4.804 21.644ZM8.25 10.875C7.95163 10.875 7.66548 10.9935 7.4545 11.2045C7.24353 11.4155 7.125 11.7016 7.125 12C7.125 12.2984 7.24353 12.5845 7.4545 12.7955C7.66548 13.0065 7.95163 13.125 8.25 13.125C8.54837 13.125 8.83452 13.0065 9.0455 12.7955C9.25647 12.5845 9.375 12.2984 9.375 12C9.375 11.7016 9.25647 11.4155 9.0455 11.2045C8.83452 10.9935 8.54837 10.875 8.25 10.875ZM10.875 12C10.875 11.7016 10.9935 11.4155 11.2045 11.2045C11.4155 10.9935 11.7016 10.875 12 10.875C12.2984 10.875 12.5845 10.9935 12.7955 11.2045C13.0065 11.4155 13.125 11.7016 13.125 12C13.125 12.2984 13.0065 12.5845 12.7955 12.7955C12.5845 13.0065 12.2984 13.125 12 13.125C11.7016 13.125 11.4155 13.0065 11.2045 12.7955C10.9935 12.5845 10.875 12.2984 10.875 12ZM15.75 10.875C15.4516 10.875 15.1655 10.9935 14.9545 11.2045C14.7435 11.4155 14.625 11.7016 14.625 12C14.625 12.2984 14.7435 12.5845 14.9545 12.7955C15.1655 13.0065 15.4516 13.125 15.75 13.125C16.0484 13.125 16.3345 13.0065 16.5455 12.7955C16.7565 12.5845 16.875 12.2984 16.875 12C16.875 11.7016 16.7565 11.4155 16.5455 11.2045C16.3345 10.9935 16.0484 10.875 15.75 10.875Z"
                    fill="#F2F2F2"
                  />
                </svg>
                Envoyer un message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showCancelModal && (
        <CancelProjectModal
          onClose={() => setShowCancelModal(false)}
          projectId={selectedProject._id}
          onSuccess={() => {
            window.location.reload(); // 🔁 recharge toute la page
          }}
        />
      )}
      {showReviewModal && (
        <ReviewModal
          onClose={() => setShowReviewModal(false)}
          onConfirm={(data) => {
            // ✅ Met à jour les états locaux après envoi réussi
            setNote(data.avis);
            setCommentaire(data.message);
          }}
          artisteId={selectedProject.artiste_id}
          projectId={selectedProject._id}
        />
      )}
      {showCouvertureModal && (
        <CouvertureImageModal
          onClose={() => setShowCouvertureModal(false)}
          couverture={selectedProject.couverture}
          projectId={selectedProject._id}
          onConfirm={() => {
            console.log('✅ Couverture modifiée');
          }}
        />
      )}
      {showValidationModal && (
        <ValidateShopAndDateModal
          onClose={() => setShowValidationModal(false)}
          selectedProject={selectedProject}
          setShowPaiementPersoProjectModal={setShowPaiementPersoProjectModal}
          setReservationData={setReservationData}
        />
      )}
      {showPaiementPersoProjectModal && (
        <PaiementPersoProjectModal
          onClose={() => setShowPaiementPersoProjectModal(false)}
          selectedProject={selectedProject}
          couverture={selectedProject.couverture}
          reservationData={reservationData}
        />
      )}
    </div>
  );
};

export default ProjectDetailsComponent;
