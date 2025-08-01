import React from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';

const conditions = [
  {
    title: 'Acceptation des conditions',
    content: `En réservant une séance tu acceptes les conditions suivantes. Elles sont là pour garantir une expérience sécurisée et sereine pour toi comme pour l’artiste.`,
  },
  {
    title: 'Âge minimum',
    content: `Les séances sont réservées aux personnes âgées de 18 ans ou plus. Une pièce d’identité officielle avec photo pourra être demandée.`,
  },
  {
    title: 'Consentement et état de santé',
    content: `Il pourra t’être demandé de remplir et signer un formulaire de consentement.

Tu t’engages à signaler toutes conditions médicales, allergies ou traitement en cours pouvant affecter la réalisation du tatouage.

L’artiste se réserve le droit de refuser une prestation si des risques pour ta santé sont identifiés.`,
  },
  {
    title: 'Arrhes et politique d’annulation',
    content: `Des arrhes sont nécessaires pour confirmer ta réservation. Elles seront déduites du prix final du tatouage.

Les arrhes et les frais de service sont non remboursables, même en cas d’annulation.
En cas de report à moins de 48 heures du rendez-vous, de nouvelles arrhes pourront être demandées.`,
  },
];

const ReservationConditionsModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4">
      <div className="bg-black max-w-[35.5rem] max-h-[30rem] w-full rounded-[1.25rem] p-8 text-white relative flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-row justify-between w-full items-center">
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-none">
            Conditions de réservation
          </p>
          <button onClick={onClose} className="text-white text-xl">
            <img src={closeIcon} alt="Fermer" className="w-[0.75rem]" />
          </button>
        </div>

        {/* Liste des conditions */}
        <div className="flex flex-col gap-6 overflow-auto scrollbar-hide pr-1">
          {conditions.map((cond, index) => (
            <div key={index} className="flex flex-col gap-2">
              <p className="text-[#F2F2F2] font-inter text-base font-semibold leading-none">
                {index + 1}. {cond.title}
              </p>
              {cond.content.split('\n').map((line, idx) => (
                <p
                  key={idx}
                  className="text-[rgba(242,242,242,0.5)] font-inter text-sm font-normal leading-normal"
                >
                  {line}
                </p>
              ))}
            </div>
          ))}

          {/* Bouton de validation */}
          <button
            onClick={onClose}
            className="mt-2 px-4 py-2 bg-[#F2F2F2] text-black rounded-full text-sm font-medium"
          >
            J’ai compris
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReservationConditionsModal;
