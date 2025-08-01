import React, { useEffect, useRef, useState } from 'react';

import calendarGrey from '../../assets/icons/calendar_grey_icon.svg';
import euroIcon from '../../assets/icons/euro_icon.svg';
import MapView from '../MapView';
import addImagenew from '../../assets/icons/add_image_new.svg';
import cancelIcon from '../../assets/icons/cancel_icon.svg';

const ProjectDetailsMobileComponent = ({ selectedProject, setSelectedProject }) => {
  const sheetRef = useRef(null);
  const [sheetHeight, setSheetHeight] = useState('30vh');
  const lastScrollTop = useRef(0);
  const readyToShrink = useRef(false);

  if (!selectedProject) return null;

  const {
    images = [],
    description = 'Aucune description',
    taille = 'Non spécifiée',
    emplacement = 'Non spécifié',
    lat,
    lng,
    address = '',
    artiste = {},
  } = selectedProject;

  const {
    name: artistName = 'Artiste inconnu',
    avatar = '',
    shops = {},
  } = artiste || {};

  const {
    name: shopName = 'Nom du shop',
    ville = 'Ville inconnue',
    images: shopImages = [],
    lat: shopLat,
    lng: shopLng,
  } = shops || {};

  useEffect(() => {
    const sheetEl = sheetRef.current;
    let touchStartY = 0;

    const handleScroll = () => {
      if (!sheetEl) return;
      const scrollTop = sheetEl.scrollTop;

      if (scrollTop > lastScrollTop.current) {
        if (sheetHeight !== '75vh') setSheetHeight('75vh');
        readyToShrink.current = false;
      }

      if (scrollTop === 0 && lastScrollTop.current > 0) {
        readyToShrink.current = true;
      }

      lastScrollTop.current = scrollTop;
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      const scrollTop = sheetEl.scrollTop;
      const currentY = e.touches[0].clientY;
      const diffY = currentY - touchStartY;

      if (sheetHeight === '30vh' && diffY < -10) {
        e.preventDefault();
        setSheetHeight('75vh');
        readyToShrink.current = false;
        return;
      }

      if (scrollTop === 0 && diffY > 10 && readyToShrink.current) {
        setSheetHeight('30vh');
        readyToShrink.current = false;
      }
    };

    if (sheetEl) {
      sheetEl.addEventListener('scroll', handleScroll, { passive: true });
      sheetEl.addEventListener('touchstart', handleTouchStart, { passive: true });
      sheetEl.addEventListener('touchmove', handleTouchMove, { passive: false });
    }

    return () => {
      if (sheetEl) {
        sheetEl.removeEventListener('scroll', handleScroll);
        sheetEl.removeEventListener('touchstart', handleTouchStart);
        sheetEl.removeEventListener('touchmove', handleTouchMove);
      }
    };
  }, [sheetHeight]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${images[0] || '/bg_logo_icon_projects.svg'})`,
          filter: 'brightness(0.6)',
        }}
      />

      <button
        onClick={() => setSelectedProject(null)}
        className="absolute top-4 left-4 z-20 text-white text-sm bg-black/50 px-3 py-1 rounded-full"
      >
        ← Retour
      </button>

      {/* ✅ Bottom sheet dynamique */}
      <div className="absolute bottom-0 w-full z-10 transition-all duration-300 ease-in-out">
        <div
          ref={sheetRef}
          className="mx-auto w-full rounded-t-2xl bg-[#1A1A1A] overflow-y-auto pt-6 scrollbar-hide"
          style={{
            height: sheetHeight,
            transition: 'height 0.3s ease',
            touchAction: 'pan-y',
          }}
        >
          <div className="px-6 pb-4">
            <div className="w-full h-fit bg-[#252525] p-6 rounded-[1.25rem] flex flex-col gap-6">
              {/* Artist Info */}
              <div className="flex gap-3">
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-[3.125rem] h-[3.125rem] rounded-full object-cover bg-[#D9D9D9]"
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

              {/* Date & Estimation */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <img src={calendarGrey} alt="" className="w-6 h-6" />
                  <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold">
                    rendez-vous à définir
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img src={euroIcon} alt="" className="w-6 h-6" />
                  <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold">
                    en attente d’estimation
                  </p>
                </div>
              </div>

              {/* Status */}
              <div className="flex gap-2.5">
                <div className="w-[0.75rem] bg-[#FF8800] rounded-full self-stretch" />
                <div className="flex flex-col gap-2">
                  <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold leading-[1.5rem]">
                    En attente
                  </p>
                  <p className="text-[rgba(242,242,242,0.5)] font-inter text-[0.875rem] leading-[1rem]">
                    {artistName} a bien reçu ta demande, tu seras notifié dès qu’il aura répondu.
                  </p>
                </div>
              </div>

              {/* Contacter l'artiste */}
              <button className="px-6 py-3 rounded-[1.875rem] border border-[#F2F2F2] text-[#F2F2F2] font-inter text-[1rem] font-medium">
                Envoyer un message
              </button>
            </div>
          </div>

          {/* Détails projet */}
          <div className="flex flex-col gap-8 px-6 py-8">
            <p className="text-white font-inter text-[1.5rem] font-semibold leading-none">
              Détails du projet
            </p>

            <div className="flex gap-x-2 w-full justify-between">
              {images.slice(0, 3).map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`project-img-${index}`}
                  className="aspect-square w-[30%] object-cover rounded-md"
                />
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-white text-start font-inter text-[1.125rem] font-semibold leading-none">
                Description
              </p>
              <p className="text-white font-inter text-base font-normal leading-normal">
                {description}
              </p>
            </div>

            <div className="flex flex-row w-fit gap-8">
              <div className="flex flex-col gap-3">
                <p className="text-white font-inter text-[1.125rem] font-semibold">
                  Emplacement
                </p>
                <div className="px-3 py-1 bg-[#414141] w-fit rounded-full">
                  <p className="text-white font-inter text-base font-medium">{emplacement}</p>
                </div>
              </div>
              <div className="self-stretch bg-[#303030] w-px" />
              <div className="flex flex-col gap-3">
                <p className="text-white font-inter text-[1.125rem] font-semibold">Taille</p>
                <div className="px-3 py-1 bg-[#414141] w-fit rounded-full">
                  <p className="text-white font-inter text-base font-medium">{taille}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Adresse */}
          <div className="bg-[#303030] h-px w-full rounded-full" />
          <div className="flex flex-col gap-6 py-8 px-6">
            <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold">Adresse</p>

            <div className="flex flex-col gap-1.5">
              <p className="text-[#F2F2F2] font-inter text-[1rem] font-bold">{shopName}</p>
              <p className="text-[rgba(242,242,242,0.5)] font-rubik text-[0.875rem]">{address}</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {shopImages.slice(0, 3).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`shop-img-${idx}`}
                  className="w-full aspect-square object-cover rounded-[0.9375rem]"
                />
              ))}
            </div>

            <MapView
              lat={shopLat || lat || 48.8566}
              lng={shopLng || lng || 2.3522}
              label={address}
            />

            <button className="w-full bg-black text-white text-sm font-semibold py-[0.88rem] px-6 rounded-full">
              Obtenir l’itinéraire
            </button>
          </div>

          {/* Options */}
          <div className="bg-[#303030] h-px w-full rounded-full" />
          <div className="flex flex-col gap-6 px-6 py-8">
            <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold">Options</p>
            <div className="flex flex-col">
              <div className="flex items-center gap-4 py-[0.84rem] cursor-pointer">
                <img src={addImagenew} alt="modifier" />
                <p>Modifier la couverture</p>
              </div>
              <div className="flex items-center gap-4 py-[0.84rem] cursor-pointer">
                <img src={cancelIcon} alt="annuler" />
                <p>Annuler la demande</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsMobileComponent;
