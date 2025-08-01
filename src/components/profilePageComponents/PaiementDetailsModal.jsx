import React from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';

const PaiementDetailsModal = ({ onClose, price }) => {
  const fraisService = 5.9;
  const arrhes = parseFloat(price ?? 0);
  const total = (arrhes + fraisService).toFixed(2);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4">
      <div className="bg-black max-w-[35.5rem] max-h-[30rem] w-full rounded-[1.25rem] py-8 px-6 text-white relative flex flex-col gap-8 shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)]">
        <div className="flex flex-row justify-between w-full items-center">
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-none">
            Détails du paiement
          </p>
          <button onClick={onClose} className="text-white text-xl">
            <img src={closeIcon} alt="Fermer" className="w-[0.75rem]" />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-row justify-between gap-[2.4375rem]">
            <div className="flex flex-col gap-2 items-start">
              <p className="text-white font-inter text-base font-semibold leading-none">
                Arrhes
              </p>
              <p className="text-[rgba(242,242,242,0.5)] font-inter text-sm font-normal leading-normal">
                Reversées intégralement à ton artiste pour réserver ton créneau
                et préparer la séance.
              </p>
            </div>
            <p className="text-white text-right font-inter text-base font-semibold leading-none whitespace-nowrap">
              {arrhes.toFixed(2)} €
            </p>
          </div>

          <div className="flex flex-row justify-between gap-[2.4375rem]">
            <div className="flex flex-col gap-2 items-start">
              <p className="text-white font-inter text-base font-semibold leading-none">
                Frais de service
              </p>
              <p className="text-[rgba(242,242,242,0.5)] font-inter text-sm font-normal leading-normal">
                Ils assurent une mise en relation fluide, claire et sécurisée
                avec ton artiste.
              </p>
            </div>
            <p className="text-white text-right font-inter text-base font-semibold leading-none whitespace-nowrap">
              {fraisService.toFixed(2)} €
            </p>
          </div>

          <div className="w-full h-px bg-[#3C3C3C] rounded-full" />

          <div className="flex flex-row justify-between w-full">
            <p className="text-white font-inter text-base font-semibold leading-normal">
              Total
            </p>
            <p className="text-white text-right font-inter text-xl font-semibold leading-normal">
              {total} €
            </p>
          </div>

          <div className="p-4 rounded-[0.9375rem] bg-[#1A1A1A]">
            <p className="text-white text-center font-inter text-sm font-normal leading-none">
              Le montant restant sera réglé en personne le jour de la séance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaiementDetailsModal;
