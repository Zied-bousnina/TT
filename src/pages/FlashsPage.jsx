import { useEffect, useState } from 'react';
import FlashCard from '../components/FlashCard';
import SkeletonFlashCard from '../components/common/SkeletonFlashCard';
import ScrollableFiveItemView from './ScrollableFiveItemView';
import { getFlashsByCategory, getFlashById } from '../api/services/FlashApi';
import ReserverFlashModal from '../components/profilePageComponents/ReserverFlashModal';
import LoginRequiredModal from '../components/LoginRequiredModal';
import PaiementModal from '../components/profilePageComponents/PaiementModal';
import ConfirmEmailModal from '../components/modals/ConfirmEmailModal';
import {
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from 'react-router-dom';
import { useFilters } from '../contexts/FiltersContext';

const mapApiFlashToModel = (apiFlash) => ({
  id: apiFlash.id,
  image: apiFlash.image,
  artistName: apiFlash.artiste_name || 'Artiste inconnu',
  city: apiFlash.shop?.city,
  shopName: apiFlash.shop?.name,
  type: 'flash',
});

const FlashsPage = ({ setActive }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [flashSections, setFlashSections] = useState({
    nouveaux: [],
    coups_coeur: [],
    populaires: [],
  });

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { handleVoirPlus } = useFilters();
  const [reserverFlashModal, setReserverFlashModal] = useState(false);
  const [flashToReserve, setFlashToReserve] = useState(null);
  const [authModal, setAuthModal] = useState(false);
  const [reservationValue, setReservationValue] = useState({});
  const [paiementModal, setPaiementModal] = useState(false);
  const [whereAmI, setWhereAmI] = useState('');
  const [showConfirmEmail, setShowConfirm] = useState(false);
  const [emailUserToConfirm, setEmailUserToConfirm] = useState('');
  const [artistId, setArtistId] = useState('');
  const [postLoginAction, setPostLoginAction] = useState(null);

  useEffect(() => {
    const flashId = searchParams.get('flash');

    if (!flashId) return;

    const fetchFlashById = async () => {
      try {
        const res = await getFlashById(flashId);
        if (res.success) {
          const formattedFlash = mapApiFlashToModel(res.data);
          setFlashToReserve(formattedFlash);
          setReserverFlashModal(true);
        } else {
          console.error('❌ Flash non trouvé ou erreur API :', res.message);
        }
      } catch (e) {
        console.error('❌ Erreur inattendue en récupérant le flash :', e);
      }
    };

    fetchFlashById();
  }, []); // 👈 seulement au premier rendu

  const reserverFlash = (flash) => {
    setFlashToReserve(flash);
    setReserverFlashModal(true);

    const params = new URLSearchParams(location.search);
    params.set('flash', flash.id || flash._id);
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  useEffect(() => {
    const fetchFlashs = async () => {
      setIsLoading(true);
      const res = await getFlashsByCategory();

      if (res.success) {
        const { nouveaux = [], coups_coeur = [], populaires = [] } = res.data;

        // 🔍 LOG brut
        console.log('✅ Flashs bruts depuis l’API :', res.data);
        console.log('📂 Nouveaux :', nouveaux);
        console.log('📂 Coups de cœur :', coups_coeur);
        console.log('📂 Populaires :', populaires);

        const formattedNouveaux = nouveaux.map(mapApiFlashToModel);
        const formattedCoupsCoeur = coups_coeur.map(mapApiFlashToModel);
        const formattedPopulaires = populaires.map(mapApiFlashToModel);

        // 🔍 LOG formatés
        console.log('🎨 Flashs formatés :', {
          nouveaux: formattedNouveaux,
          coups_coeur: formattedCoupsCoeur,
          populaires: formattedPopulaires,
        });

        setFlashSections({
          nouveaux: formattedNouveaux,
          coups_coeur: formattedCoupsCoeur,
          populaires: formattedPopulaires,
        });
      } else {
        console.error('❌ Erreur lors du chargement des flashs :', res.message);
      }

      setIsLoading(false);
    };

    fetchFlashs();
  }, []);

  const sectionsToRender = [
    { key: 'nouveaux', title: 'Flashs · Nouveaux' },
    { key: 'coups_coeur', title: 'Flashs · Coups de cœur' },
    { key: 'populaires', title: 'Flashs · Populaires' },
  ];

  return (
    <div className="min-h-screen text-white flex flex-col gap-8 pr-9">
      {sectionsToRender.map(({ key, title }) => (
        <ScrollableFiveItemView
          key={key}
          title={title}
          type="flash"
          items={isLoading ? Array(5).fill({}) : flashSections[key]}
          renderItem={(item, index) =>
            isLoading ? (
              <SkeletonFlashCard key={index} />
            ) : (
              <FlashCard
                key={item.id}
                flash={item}
                reserverFlash={reserverFlash}
                onRequireAuth={({ id }) => {
                  setAuthModal(true);
                  setEmailUserToConfirm('');
                  setWhereAmI('likeFlash');
                  // 👇 Définit l'action à exécuter après login
                  setPostLoginAction(() => () => {
                    // Remplace ça par ta vraie fonction si tu as un toggleFlash
                    console.log('✅ Action post-login : favori Flash', id);
                    // toggleFlash(id, true); // si tu as cette fonction dans le context
                  });
                }}
              />
            )
          }
          onVoirPlus={() => {
            setActive('flashs')
            handleVoirPlus('flashs')}}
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

      {authModal && (
        <LoginRequiredModal
          onClose={() => setAuthModal(false)}
          setEmailUserToConfirm={setEmailUserToConfirm}
          setShowConfirm={setShowConfirm}
          whereAmI={whereAmI}
          setAuthModal={setAuthModal}
          setPaiementModal={setPaiementModal}
          setArtistId={setArtistId}
          postLoginAction={postLoginAction} // 👈 ici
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
          personalProjectData={personalProjectData}
        />
      )}
    </div>
  );
};

export default FlashsPage;
