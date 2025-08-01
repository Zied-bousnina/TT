import React, { useRef, useState, useEffect } from 'react';
import ArtisteHeader from '../components/profilePageComponents/ArtisteHeader';
import TattooGallerySection from '../components/profilePageComponents/TattooGallerySection';
import FlashsSection from '../components/profilePageComponents/FlashsSection';
import AddressSection from '../components/profilePageComponents/AddressSection';
import InfosSection from '../components/profilePageComponents/InfosSection';
import AvisSection from '../components/profilePageComponents/AvisSection';
import QuestionsSection from '../components/profilePageComponents/QuestionsSection';
import StickySidebar from '../components/profilePageComponents/StickySidebar';
import ContacterModal from '../components/profilePageComponents/ContacterModal';
import PersoProjectModal from '../components/profilePageComponents/PersoProjectModal';
import {
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from 'react-router-dom';

import { useAuth } from '../contexts/AuthContext';
import LoginRequiredModal from '../components/LoginRequiredModal';
import AvisModal from '../components/profilePageComponents/AvisModal';
import TattooGalleryModal from '../components/profilePageComponents/TattooGalleryModal';
import ReserverFlashModal from '../components/profilePageComponents/ReserverFlashModal';
import PaiementModal from '../components/profilePageComponents/PaiementModal';
import ConfirmEmailModal from '../components/modals/ConfirmEmailModal';
import {
  getArtisteByUserName,
  getArtisteConfigById,
} from '../api/services/ArtistesApi';
import ArtistByIdResponseModel from '../models/ArtistByIdResponseModel';
import { createProject } from '../api/services/ProjectApi';

const ArtistProfilePage = () => {
  const [contacterModal, setContacterModal] = useState({
    open: false,
    closeFullScreenModal: null,
  });
  const [persoProjectModal, setPersoProjectModal] = useState(false);
  const [authModal, setAuthModal] = useState(false);
  const [avisModal, setAvisModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [reserverFlashModal, setReserverFlashModal] = useState(false);
  const [paiementModal, setPaiementModal] = useState(false);
  const [showConfirmEmail, setShowConfirm] = useState(false);

  const [reservationValue, setReservationValue] = useState({});
  const [personalProjectData, setPersonalProjectData] = useState({});
  const [emailUserToConfirm, setEmailUserToConfirm] = useState('');
  const [whereAmI, setWhereAmI] = useState('');

  const [tattouages, setTattouages] = useState([]);
  const [flashs, setFlashs] = useState([]);
  const [shops, setShops] = useState([]);
  const [informations, setInformations] = useState([]);
  const [avis, setAvis] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [tags, setTags] = useState([]);
  const [subTags, setSubTags] = useState([]);
  const [artistData, setArtistData] = useState(null);
  const [galleryType, setGalleryType] = useState('tattouage');
  const [flashToReserve, setFlashToReserve] = useState(null);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [artisteConfig, setArtisteConfig] = useState({});
  const [artistId, setArtistId] = useState('');
  const [id, setId] = useState('');
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const navigate = useNavigate();
  const { username } = useParams();
  const { isAuthenticated, user } = useAuth();

  const openGallery = (type) => {
    setGalleryType(type);
    setShowModal(true);
    setList(type === 'tattouage' ? tattouages : flashs);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await getArtisteByUserName(username);
        if (res.success) {
          console.log('🟢 Données brutes reçues depuis l’API :', res.data);
          const artistInstance = new ArtistByIdResponseModel(res.data);

          const artisteId = res.data.id;
          setId(artisteId);
          setArtistId(artisteId);

          setTattouages(artistInstance.getAllTatouages());
          setFlashs(artistInstance.getAllFlashs());
          setShops(artistInstance.getAllShops());
          setInformations(artistInstance.getInformations());
          setAvis(artistInstance.getAvis());
          setQuestions(artistInstance.getQuestions());
          setTags(artistInstance.getTags());
          setSubTags(artistInstance.getSubTags());
          setArtistData(artistInstance);

          const configRes = await getArtisteConfigById(artisteId);
          if (configRes.success) {
            console.log('🛠 Config artiste :', configRes.data);
            setArtisteConfig(configRes.data);
          }
        } else {
          console.error('❌ Impossible de charger l’artiste');
        }
      } catch (error) {
        console.error(
          '❌ Erreur lors du chargement des données artiste/config',
          error
        );
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchData();
    }
  }, [username]); // ✅ trigger only when username changes

  const reserverFlash = (flash) => {
    setFlashToReserve(flash);
    setReserverFlashModal(true);

    const params = new URLSearchParams(location.search);
    params.set('flash', flash.id || flash._id); // ⬅️ supporte id ou _id
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  useEffect(() => {
    if (Object.keys(personalProjectData).length > 0) {
      console.log('📦 Nouveau personalProjectData :', personalProjectData);
    }
  }, [personalProjectData]);

  const handleSubmitPersonnalProject = async (formData) => {
    setPersonalProjectData(formData);

    if (!isAuthenticated) {
      setAuthModal(true);
      return;
    }

    try {
      const payload = {
        token: user.token,
        images: formData.referenceImages,
        description: formData.idea,
        taille: formData.size,
        emplacement: formData.placement,
        budget: formData.budget,
        status: 'en attente',
        artiste_id: id, // depuis useParams()
      };

      const res = await createProject(payload);

      if (res.success) {
        const projectId = res.data.project._id;
        console.log('✅ Projet créé avec succès :', res.data);

        // Redirige vers l’URL avec ID en paramètre
        navigate(`/projects?success=true&id=${projectId}`);
      } else {
        console.error('❌ Erreur serveur :', res.message || res.detail);
      }
    } catch (error) {
      console.error(
        '❌ Erreur inattendue lors de la création du projet :',
        error
      );
    }
  };

  useEffect(() => {
    const flashId = searchParams.get('flash');
    if (!flashId || !flashs || flashs.length === 0) return;

    const foundFlash = flashs.find(
      (f) => String(f.id) === flashId || String(f._id) === flashId
    );

    if (foundFlash) {
      console.log('🔍 Flash trouvé depuis URL :', foundFlash);
      setFlashToReserve(foundFlash);
      setReserverFlashModal(true);
      // ❌ navigate(...) supprimé pour conserver l'URL intacte
    } else {
      console.warn('⚠️ Aucun flash ne correspond à l’ID fourni dans l’URL');
    }
  }, [searchParams, flashs]);

  const tattooGalleryRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [isTattooGalleryVisible, setIsTattooGalleryVisible] = useState(false);

  useEffect(() => {
    if (loading) return; // Attends que les données soient chargées

    const currentRef = tattooGalleryRef.current;
    if (!currentRef) return; // Le DOM n'est pas encore prêt

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsTattooGalleryVisible(entry.isIntersecting);
      },
      {
        root: null, // viewport
        threshold: 0.1,
      }
    );

    observer.observe(currentRef);

    return () => {
      observer.unobserve(currentRef);
      observer.disconnect();
    };
  }, [loading]); // ← re-run l’effet après loading

  useEffect(() => {
    console.log('🎯 TattooGallery visible:', isTattooGalleryVisible);
  }, [isTattooGalleryVisible]);

  const contacterButtonRef = useRef(null); // ⬅️ ref pour le bouton
  const [isContacterVisible, setIsContacterVisible] = useState(true);
  useEffect(() => {
    const current = contacterButtonRef.current;
    if (!current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContacterVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
        rootMargin: '-88px 0px 0px 0px', // ⬅️ 88px de marge en haut
      }
    );

    observer.observe(current);

    return () => {
      observer.disconnect();
    };
  }, [loading]);

  // 🔹 Déclencher les actions uniquement après le chargement complet
  useEffect(() => {
    if (loading) return; // ⬅️ Ne rien faire tant que les données ne sont pas chargées

    if (location.state?.action === 'RESERVER_FLASH') {
      console.log('🎯 Action détectée : RESERVER_FLASH');
      openGallery('flash'); // 👉 ouvre la galerie flash
    }

    if (location.state?.action === 'CREER_PROJET') {
      console.log('🎯 Action détectée : CREER_PROJET');
      setPersoProjectModal(true); // 👉 ouvre le modal projet perso
    }
  }, [loading, location.state]); // ⬅️ on dépend du chargement et de l'action

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#1A1A1A] h-screen overflow-x-hidden">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-screen text-white bg-[#1A1A1A] ">
      <ArtisteHeader
        isRightColumnVisible={!isTattooGalleryVisible}
        setContacterModal={setContacterModal}
        isContacterVisible={!isContacterVisible} // ⬅️ ici
        scrollContainerRef={scrollContainerRef}
      />

      <div
        className="max-w-[70rem] w-full p-8 pt-28 overflow-y-auto scrollbar-hide h-screen space-y-7"
        ref={scrollContainerRef}
      >
        <TattooGallerySection
          ref={tattooGalleryRef}
          openGallery={openGallery}
          tattouages={tattouages}
          galleryType={galleryType}
          name={artistData.name}
        />

        <div className="flex w-full gap-8">
          <div className="w-full flex flex-col gap-8 items-start">
            <FlashsSection
              openGallery={() => openGallery('flash')}
              description={artistData.description}
              flashs={flashs}
              reserverFlash={reserverFlash}
            />
            <div className="h-[1px] w-full bg-[#303030] rounded-full" />
            <AddressSection shops={shops} />
          </div>

          <StickySidebar
            contacterButtonRef={contacterButtonRef} // ⬅️ ici
            setContacterModal={setContacterModal}
            avatar={artistData.avatar}
            name={artistData.name}
            shopInfo={artistData.getFormattedMainShopObject()}
            rate={artistData.rate}
            avisCount={artistData.getNumberOfAvis()}
            nextAvailibility={artistData.nextAvailability}
            tags={tags}
            subTags={subTags}
            id={artistData.id}
          />
        </div>

        <div className="flex w-full gap-8">
          <div className="w-full flex flex-col gap-8 items-start">
            <div className="h-[1px] w-full bg-[#303030] rounded-full" />
            <InfosSection informations={informations} />
            <div className="h-[1px] w-full bg-[#303030] rounded-full" />
            <AvisSection
              setAvisModal={setAvisModal}
              avis={avis}
              rate={artistData.rate}
            />
            <div className="h-[1px] w-full bg-[#303030] rounded-full" />
            <QuestionsSection questions={questions} />
          </div>
        </div>
      </div>

      {showModal && (
        <TattooGalleryModal
          onClose={() => setShowModal(false)}
          contacterModal={contacterModal}
          setContacterModal={setContacterModal}
          galleryType={galleryType}
          list={list}
          reserverFlash={reserverFlash}
          name={artistData.name}
        />
      )}

      

      {contacterModal.open && (
        <ContacterModal
          onClose={() => {
            setContacterModal({ open: false, closeFullScreenModal: null });
            // 🔹 On ferme aussi le FullScreenModal si défini
            if (contacterModal.closeFullScreenModal)
              contacterModal.closeFullScreenModal();
          }}
          closeFullScreenModal={contacterModal.closeFullScreenModal}
          setPersoProjectModal={setPersoProjectModal}
          openGallery={() => openGallery('flash')}
          setShowModal={setShowModal}
        />
      )}

      {persoProjectModal && (
        <PersoProjectModal
          onClose={() => setPersoProjectModal(false)}
          handleSubmitPersonnalProject={handleSubmitPersonnalProject}
          setWhereAmI={setWhereAmI}
          artistData={artistData}
        />
      )}

      {authModal && (
        <LoginRequiredModal
          onClose={() => setAuthModal(false)}
          handleSubmitPersonnalProject={handleSubmitPersonnalProject}
          personalProjectData={personalProjectData}
          setEmailUserToConfirm={setEmailUserToConfirm}
          setShowConfirm={setShowConfirm}
          whereAmI={whereAmI}
          setAuthModal={setAuthModal}
          setPaiementModal={setPaiementModal}
          id={id}
        />
      )}

      {avisModal && (
        <AvisModal onClose={() => setAvisModal(false)} avis={avis} />
      )}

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

      {paiementModal && (
        <PaiementModal
          onClose={() => setPaiementModal(false)}
          reservationValue={reservationValue}
          artisteConfig={artisteConfig}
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
          id={id}
        />
      )}
    </div>
  );
};

export default ArtistProfilePage;
