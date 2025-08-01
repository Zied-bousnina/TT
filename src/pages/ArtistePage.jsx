import { useEffect, useState } from 'react';
import TattooCard from '../components/TattooCard';
import FlashCard from '../components/FlashCard';
import SkeletonTattooCard from '../components/common/SkeletonTattooCard';
import SkeletonFlashCard from '../components/common/SkeletonFlashCard';
import ScrollableFiveItemView from './ScrollableFiveItemView';
import { getArtistesByCategory } from '../api/services/ArtistesApi';
import ArtistesByCategoryResponseModel from '../models/ArtistesByCategoryResponseModel';
import { useFavourites } from '../contexts/FavouriteContext';
import ReserverFlashModal from '../components/profilePageComponents/ReserverFlashModal';
import PaiementModal from '../components/profilePageComponents/PaiementModal';
import LoginRequiredModal from '../components/LoginRequiredModal';
import ConfirmEmailModal from '../components/modals/ConfirmEmailModal';
import FullScreenTattoo from '../components/FullScreenTattoo';
import { useFilters } from '../contexts/FiltersContext';

const mapApiArtisteToTattooModel = (a, badge = '') => ({
  id: a.id,
  name: a.name,
  location: `${a.shops[0]?.name || 'Studio inconnu'}, ${a.shops[0]?.ville || 'Ville inconnue'}`,
  rating: parseFloat(a.rate),
  reviewsCount: Math.floor(Math.random() * 100),
  tags: a.tags || [],
  badge: badge,
  images: (a.tatouages || []).slice(0, 5).map((t) => t.image),
  disponibilite: a.next_availability,
  user_name: a.user_name,
});

const mapApiFlashToModel = (f) => ({
  id: f.id,
  image: f.image,
  artistName: f.artiste?.name || 'Artiste inconnu',
  artisteId: f.artiste.id,

  location: `${f.artiste?.shops?.name || 'Studio inconnu'}, ${f.artiste?.shops?.ville || 'Ville inconnue'}`,
  shopName: f.artiste?.shops[0]?.name,
  city: f.artiste?.shops[0]?.ville,
  type: f.type,
});

const ArtistePage = ({ setActive }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [blocks, setBlocks] = useState({
    nouveaux: [],
    populaires: [],
    coups_coeur: [],
    flashs: [],
    tatouages: [],
  });

  // États pour les modales
  const [reserverFlashModal, setReserverFlashModal] = useState(false);
  const [flashToReserve, setFlashToReserve] = useState(null);
  const [authModal, setAuthModal] = useState(false);
  const [reservationValue, setReservationValue] = useState({});
  const [paiementModal, setPaiementModal] = useState(false);
  const [whereAmI, setWhereAmI] = useState('');
  const [loginRequireText, setLoginRequireText] = useState(false);
  const [showConfirmEmail, setShowConfirm] = useState(false);
  const [emailUserToConfirm, setEmailUserToConfirm] = useState('');
  const [artistId, setArtistId] = useState('');
  const { favouritesReady } = useFavourites();

  const [selectedTattooIndex, setSelectedTattooIndex] = useState(null);
  const [showTattooModal, setShowTattooModal] = useState(false);

  const { handleVoirPlus } = useFilters();
  const [postLoginAction, setPostLoginAction] = useState(null);

  // Charger les artistes et les flashs
  useEffect(() => {
    const fetchArtists = async () => {
      setIsLoading(true);
      const res = await getArtistesByCategory();

      if (res.success) {
        const model = new ArtistesByCategoryResponseModel(res.data);
        setBlocks({
          nouveaux: model.getNouveaux().map((a) => mapApiArtisteToTattooModel(a, 'new')).slice(0, 8),
          populaires: model.getPopulaires().map((a) => mapApiArtisteToTattooModel(a, 'populaire')).slice(0, 8),
          coups_coeur: model.getCoupsDeCoeur().map((a) => mapApiArtisteToTattooModel(a, 'coup_de_coeur')).slice(0, 8),
          flashs: model.getFlashs().map(mapApiFlashToModel).slice(0, 8),
          tatouages: model.getTatouages().map(mapApiFlashToModel).slice(0, 8),
        });
      } else {
        console.error('❌ Erreur chargement artistes par catégorie :', res.message);
      }

      setIsLoading(false);
    };

    fetchArtists();
  }, []);

  const isStillLoading = isLoading || !favouritesReady;

  // Fonction appelée quand on clique sur un flash
  const reserverFlash = (flash) => {
    setFlashToReserve(flash);
    setReserverFlashModal(true);
  };

  // Blocs à afficher
  const blocksToRender = [
    { title: 'Artistes · Coups de cœur', key: 'coups_coeur', type: 'artist', onVoirPlus: () => handleVoirPlus('artistes') },
    { title: 'Artistes · Populaires', key: 'populaires', type: 'artist', onVoirPlus: () => handleVoirPlus('artistes') },
    { title: 'Artistes · Nouveaux', key: 'nouveaux', type: 'artist', onVoirPlus: () => handleVoirPlus('artistes') },
    {
      title: 'Flashs · Sélection',
      key: 'flashs',
      type: 'flash',
      onVoirPlus: () => {
        setActive('flashs');
        handleVoirPlus('flashs');
      },
    },
    {
      title: 'Tatouages · Sélection',
      key: 'tatouages',
      type: 'flash',
      onVoirPlus: () => {
        setActive('tatouages');
        handleVoirPlus('tatouages');
      },
    },
  ];

  return (
    <div className="min-h-screen text-white flex flex-col gap-8 pr-9">
      {blocksToRender.map(({ title, key, type, onVoirPlus }) => (
        <ScrollableFiveItemView
          key={key}
          title={title}
          type={type}
          items={isStillLoading ? Array(8).fill({}) : blocks[key].slice(0, 8)}
          onVoirPlus={onVoirPlus}
          renderItem={(item, index) =>
            isStillLoading ? (
              type === 'artist' ? <SkeletonTattooCard key={index} /> : <SkeletonFlashCard key={index} />
            ) : type === 'artist' ? (
              <TattooCard
                key={item.id}
                artist={item}
                preview={false}
                onRequireAuth={({ id }) => {
                  setAuthModal(true);
                  setEmailUserToConfirm('');
                  setWhereAmI('likeArtist');
                  setLoginRequireText(false);
                  setPostLoginAction(() => () => {
                    toggleArtiste(id, true);
                  });
                }}
              />
            ) : (
              <FlashCard
                key={item.id}
                flash={item}
                reserverFlash={key === 'flashs' ? reserverFlash : undefined}
                onClick={
                  key === 'tatouages'
                    ? () => {
                        const trueIndex = blocks.tatouages.findIndex((t) => t.id === item.id);
                        setSelectedTattooIndex(trueIndex);
                        setShowTattooModal(true);
                      }
                    : undefined
                }
                onRequireAuth={({ id }) => {
                  setAuthModal(true);
                  setEmailUserToConfirm('');
                  setWhereAmI('likeFlash');
                  setLoginRequireText(false);
                  setPostLoginAction(() => () => {
                    if (item.type === 'flash') {
                      toggleFlash(id, true);
                    } else {
                      toggleTatouage(id, true);
                    }
                  });
                }}
              />
            )
          }
        />
      ))}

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

      {showTattooModal && (
        <FullScreenTattoo
          tattooList={blocks.tatouages}
          currentIndex={selectedTattooIndex}
          setCurrentIndex={setSelectedTattooIndex}
          onClose={() => {
            setShowTattooModal(false);
            setSelectedTattooIndex(null);
          }}
          artistName="Artiste"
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
          loginRequireText={loginRequireText}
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
        />
      )}
    </div>
  );
};

export default ArtistePage;
