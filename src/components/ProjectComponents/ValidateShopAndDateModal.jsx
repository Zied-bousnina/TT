import React, { useEffect, useState } from 'react';
import logo from '../../assets/images/logo-placeholder.svg';
import back from '../../assets/icons/back_arrow_icon.svg';
import DateSelectorComponent from '../profilePageComponents/DateSelectorComponent';

const ValidateShopAndDateModal = ({ onClose, selectedProject, setShowPaiementPersoProjectModal, setReservationData }) => {
  const [currentShopIndex, setCurrentShopIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const shopList = selectedProject?.artiste?.shops || [];
  const currentShop = shopList[currentShopIndex] || {};

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const availableHours = [
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '12:30',
    '13:00',
    '13:30',
    '14:00',
    '15:00',
    '16:00',
    '16:30',
  ].filter((hourStr) => {
    if (!selectedDate) return true;
    const now = new Date();
    const selected = new Date(selectedDate);
    const isToday = now.toDateString() === selected.toDateString();

    if (!isToday) return true;

    const [h, m] = hourStr.split(':').map(Number);
    const slotTime = new Date(selected);
    slotTime.setHours(h, m, 0, 0);
    return slotTime > now;
  });

 const reserveButtonClick = () => {
  const reservation = {
    projectId: selectedProject._id,
    userId: selectedProject.user_id,
    artistId: selectedProject.artiste_id,
    shop: {
      id: currentShop.id,
      name: currentShop.name,
      city: currentShop.ville,
    },
    //vignette: selectedProject.vignette,
    arrhes: selectedProject.arrhes,
    estimation: selectedProject.estimation,
    emplacement: selectedProject.emplacement,
    taille: selectedProject.taille,
    date: selectedDate,
    time: selectedTime,
    artisteName: selectedProject.artiste.name,
  };

  console.log('✅ Objet de réservation :', reservation);
  setReservationData(reservation);
  setShowPaiementPersoProjectModal(true);
  
  //onClose(); // Ferme la modal
};


  const returnButton = () => onClose();

  return (
    <div className="fixed inset-0 z-40 h-full bg-[#1A1A1A] flex flex-col items-center">
      {/* Header */}
      <div className="w-full bg-black px-6 py-3 flex justify-start">
        <button onClick={onClose}>
          <img src={logo} alt="Fermer" className="w-[2rem] h-[2.4rem]" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-row gap-6 py-8 px-[6.25rem] overflow-y-auto scrollbar-hide h-full">
        {/* Back Button */}
        <div className="flex flex-col">
          <button
            className="bg-[#252525] rounded-full p-4"
            onClick={returnButton}
          >
            <img src={back} alt="Retour" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex flex-col gap-8 w-[34rem]">
          <div className="flex flex-col gap-8 w-full px-6 py-8 rounded-[1.25rem] bg-white/5 shadow-[0px_12px_24px_0px_rgba(0,0,0,0.25)]">
            {/* Lieu du rendez-vous */}
            <div>
              <p className="text-[#F2F2F2] text-[1.375rem] font-semibold font-inter mb-4">
                Lieu du rendez-vous
              </p>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {shopList.map((shop, index) => {
                  const isSelected = index === currentShopIndex;
                  return (
                    <button
                      key={index}
                      onClick={() => setCurrentShopIndex(index)}
                      className={`flex flex-col items-center px-6 py-3 rounded-full transition text-white ${
                        isSelected
                          ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                          : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                      }`}
                    >
                      <p
                        className={`text-[1rem] font-inter ${isSelected ? 'font-semibold' : 'font-normal'}`}
                      >
                        {shop.name}
                      </p>
                      <p className="text-[0.875rem] text-[rgba(242,242,242,0.5)]">
                        {shop.ville}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Galerie d'images */}
            <div className="w-full overflow-hidden">
              <div className="flex overflow-x-auto gap-2 scrollbar-hide scroll-smooth">
                {currentShop.images?.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Shop ${idx}`}
                    className="w-40 h-40 object-cover rounded-xl"
                  />
                ))}
              </div>
            </div>

            <div className="w-full h-[1px] bg-[#393939]" />

            {/* Date & heure */}
            <div className="w-full">
              <p className="text-[#F2F2F2] text-[1.375rem] font-semibold font-inter mb-4">
                Choix de la date & heure
              </p>
              {selectedProject?.type_validation !== 'with suggestion' && (
                <DateSelectorComponent
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                />
              )}
            </div>

            {/* Heures disponibles */}
            {selectedProject?.type_validation !== 'with suggestion' && (
              <div className="grid grid-cols-3 gap-2 w-full">
                {availableHours.map((h, i) => {
                  const active = selectedTime === h;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedTime(active ? null : h)}
                      className={`px-6 py-3 rounded-[1.875rem] transition text-center ${
                        active
                          ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                          : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                      }`}
                    >
                      <p
                        className={`text-[1rem] font-inter ${active ? 'font-semibold' : 'font-normal'} text-[#F2F2F2]`}
                      >
                        {h}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {selectedProject?.type_validation !== 'without suggestion' && (
              <div className="flex flex-wrap gap-3">
                {selectedProject.time?.map((suggestion, idx) => {
                  const isSelected =
                    selectedTime === suggestion.time &&
                    selectedDate === suggestion.date;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedTime(null);
                          setSelectedDate(null);
                        } else {
                          setSelectedTime(suggestion.time);
                          setSelectedDate(suggestion.date);
                        }
                      }}
                      className={`flex flex-col items-center px-6 py-3 rounded-full transition text-white ${
                        isSelected
                          ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                          : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                      }`}
                    >
                      <p className="text-[1rem] font-inter font-semibold">
                        {new Date(suggestion.date).toLocaleDateString('fr-FR', {
                          weekday: 'short',
                          day: '2-digit',
                          month: 'short',
                        })}
                      </p>
                      <p className="text-[0.875rem] text-[rgba(242,242,242,0.7)]">
                        {suggestion.time}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* CTA */}
            <button
              onClick={reserveButtonClick}
              disabled={!selectedTime}
              className={`h-12 px-6 py-3 rounded-[1.875rem] transition-all font-inter ${
                selectedTime
                  ? 'bg-[#F2F2F2] text-black'
                  : 'bg-[#444444] text-white/40 cursor-not-allowed'
              }`}
            >
              Sélectionner ce rendez-vous
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValidateShopAndDateModal;
