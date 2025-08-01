import React, { useState, useEffect } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import { addCard } from '../../api/services/BanqueApi'; // ✅ Import de l'API

const AddCardModal = ({ onClose, user, onCardAdded }) => {
  const [errors, setErrors] = useState({
    cardNumber: '',
    expiration: '',
    cryptogramme: '',
  });
  const [loading, setLoading] = useState(false);

  // 🔹 Bloquer le scroll du body quand la modal est ouverte
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // 🔹 Fermer la modal avec la touche Échap
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // 🔹 Soumission du formulaire
  const handleSubmit = async () => {
    const newErrors = {
      cardNumber: '',
      expiration: '',
      cryptogramme: '',
    };

    const cardNumberRaw = document.getElementById('cardNumber')?.value.trim();
    const expiration = document.getElementById('expiration')?.value.trim();
    const cryptogramme = document.getElementById('cryptogramme')?.value.trim();

    const cardNumberDigitsOnly = cardNumberRaw.replace(/\s+/g, '');

    // ✅ Validation
    if (!cardNumberRaw) {
      newErrors.cardNumber = 'Le numéro de carte est requis.';
    } else if (cardNumberDigitsOnly.length !== 16) {
      newErrors.cardNumber =
        'Le numéro de carte doit contenir exactement 16 chiffres.';
    }

    if (!expiration) {
      newErrors.expiration = "La date d'expiration est requise.";
    }

    if (!cryptogramme) {
      newErrors.cryptogramme = 'Le cryptogramme est requis.';
    }

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((val) => val !== '');
    if (hasErrors) return;

    // 🔹 Envoi au backend
    try {
      setLoading(true);
      const cardData = {
        card_number: cardNumberDigitsOnly,
        expiration_date: expiration,
        cryptogramme: cryptogramme,
      };

      const response = await addCard(cardData, user.token); // ✅ Appel API

      console.log('✅ Carte ajoutée sur le serveur', response.card);

      // ✅ On notifie le parent pour l'ajouter directement dans la liste
      if (onCardAdded) onCardAdded(response.card);

      onClose();
    } catch (error) {
      console.error('❌ Erreur lors de l’ajout de la carte :', error);
      alert("Impossible d'ajouter la carte. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-black w-[30.8125rem] rounded-[1.25rem] pt-6 pb-4 text-white relative flex flex-col gap-8 shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-row justify-between w-full items-center px-6">
          <div></div>
          <p className="text-white text-center font-inter text-[1rem] font-semibold leading-normal">
            Indiquez les informations de votre carte
          </p>
          <button onClick={onClose} className="text-white text-xl">
            <img src={closeIcon} alt="Fermer" className="w-[0.75rem]" />
          </button>
        </div>

        {/* Formulaire */}
        <div className="flex flex-col overflow-auto scrollbar-hide px-6">
          <div className="flex flex-col">
            {/* Numéro de carte */}
            <div className="relative w-full">
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                placeholder=" "
                inputMode="numeric"
                maxLength={19}
                onChange={(e) => {
                  let value = e.target.value.replace(/\D/g, '');
                  value = value.replace(/(.{4})/g, '$1 ').trim();
                  e.target.value = value;
                }}
                className={`peer flex h-[3.5625rem] w-full pl-4 pr-4 pt-4 pb-1 
                  text-[rgba(242,242,242,0.5)] text-[1rem] font-normal font-inter 
                  bg-[#181818] border ${
                    errors.cardNumber
                      ? 'border-[#BA280D]'
                      : 'border-[#2E2E2E]'
                  } 
                  rounded-t-[0.9375rem] focus:outline-none focus:ring-0 
                  ${
                    errors.cardNumber
                      ? 'focus:border-[#BA280D]'
                      : 'focus:border-[#F2F2F2]'
                  }`}
              />

              <label
                htmlFor="cardNumber"
                className={`absolute left-4 flex items-center gap-1 font-inter transition-all
                  text-[0.75rem] font-light top-2
                  peer-placeholder-shown:top-4
                  peer-placeholder-shown:text-[1rem]
                  peer-placeholder-shown:font-normal
                  peer-focus:top-2
                  peer-focus:text-[0.75rem]
                  peer-focus:font-light
                  ${
                    errors.cardNumber
                      ? 'text-[#BA280D]'
                      : 'text-[rgba(242,242,242,0.4)]'
                  }`}
              >
                Numéro de carte
              </label>
            </div>

            {/* Expiration et Cryptogramme */}
            <div className="flex flex-row">
              {/* Expiration */}
              <div className="relative w-full">
                <input
                  type="text"
                  name="expiration"
                  id="expiration"
                  placeholder=" "
                  inputMode="numeric"
                  maxLength={7}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length > 2) {
                      value = value.slice(0, 2) + ' / ' + value.slice(2, 4);
                    }
                    e.target.value = value;
                  }}
                  className={`peer flex h-[3.5625rem] w-full pl-4 pr-4 pt-4 pb-1 
                    text-[rgba(242,242,242,0.5)] text-[1rem] font-normal font-inter 
                    bg-[#181818] border ${
                      errors.expiration
                        ? 'border-[#BA280D]'
                        : 'border-[#2E2E2E]'
                    } 
                    rounded-bl-[0.9375rem] focus:outline-none focus:ring-0 
                    ${
                      errors.expiration
                        ? 'focus:border-[#BA280D]'
                        : 'focus:border-[#F2F2F2]'
                    }`}
                />
                <label
                  htmlFor="expiration"
                  className={`absolute left-4 font-inter transition-all
                    text-[0.75rem] font-light top-2
                    peer-placeholder-shown:top-4
                    peer-placeholder-shown:text-[1rem]
                    peer-focus:top-2
                    peer-focus:text-[0.75rem]
                    peer-focus:font-light
                    ${
                      errors.expiration
                        ? 'text-[#BA280D]'
                        : 'text-[rgba(242,242,242,0.4)]'
                    }`}
                >
                  Expiration
                </label>
              </div>

              {/* Cryptogramme */}
              <div className="relative w-full">
                <input
                  type="text"
                  id="cryptogramme"
                  name="cryptogramme"
                  inputMode="numeric"
                  maxLength={3}
                  onChange={(e) => {
                    e.target.value = e.target.value.replace(/\D/g, '');
                  }}
                  placeholder=" "
                  className={`peer flex h-[3.5625rem] w-full pl-4 pr-4 pt-4 pb-1 
                    text-[rgba(242,242,242,0.5)] text-[1rem] font-normal font-inter 
                    bg-[#181818] border ${
                      errors.cryptogramme
                        ? 'border-[#BA280D]'
                        : 'border-[#2E2E2E]'
                    } 
                    rounded-br-[0.9375rem] focus:outline-none focus:ring-0 
                    ${
                      errors.cryptogramme
                        ? 'focus:border-[#BA280D]'
                        : 'focus:border-[#F2F2F2]'
                    }`}
                />
                <label
                  htmlFor="cryptogramme"
                  className={`absolute left-4 font-inter transition-all
                    text-[0.75rem] font-light top-2
                    peer-placeholder-shown:top-4
                    peer-placeholder-shown:text-[1rem]
                    peer-focus:top-2
                    peer-focus:text-[0.75rem]
                    peer-focus:font-light
                    ${
                      errors.cryptogramme
                        ? 'text-[#BA280D]'
                        : 'text-[rgba(242,242,242,0.4)]'
                    }`}
                >
                  Cryptogramme
                </label>
              </div>
            </div>

            {/* Erreurs globales */}
            <p className="mt-2 ml-4 text-[#BA280D] font-inter text-xs font-normal leading-none">
              {(errors.cardNumber || errors.expiration || errors.cryptogramme) &&
                [errors.cardNumber, errors.expiration, errors.cryptogramme]
                  .filter((e) => e)
                  .join(' / ')}
            </p>
          </div>
        </div>

        {/* Footer boutons */}
        <div className="-mt-2">
          <div className="h-px w-full bg-[#303030]" />
          <div className="pt-4 px-6 flex flex-row justify-between">
            <button
              onClick={onClose}
              className="text-[#F2F2F2] font-inter text-base font-medium
                flex h-12 px-5 py-3 justify-center items-center gap-[0.375rem]"
            >
              Annuler
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="text-black font-inter text-base font-medium
                flex h-12 px-6 py-3 justify-center items-center gap-[0.375rem]
                rounded-[1.875rem] bg-[#F2F2F2] disabled:opacity-50"
            >
              {loading ? 'Ajout...' : 'Terminer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCardModal;
