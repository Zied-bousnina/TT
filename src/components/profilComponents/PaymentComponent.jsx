import { useState, useEffect } from 'react';
import paypalLogo from '../../assets/icons/paypal_logo.png';
import visaLogo from '../../assets/icons/visa_logo.png';
import mastercardLogo from '../../assets/icons/mastercard_logo.png';
import historyIcon from '../../assets/icons/history_icon.svg';
import PaymentHistory from './PaymentHistory';
import { FiArrowLeft } from 'react-icons/fi';
const initialPayments = [
  {
    id: 1,
    type: 'paypal',
    icon: paypalLogo,
    label: 'PayPal',
    description: 'jo***@gmail.com',
  },
  {
    id: 2,
    type: 'visa',
    icon: visaLogo,
    label: 'Visa 4078',
    description: 'Date d’expiration : 06/2027',
  },
  {
    id: 3,
    type: 'mastercard',
    icon: mastercardLogo,
    label: 'Mastercard 2047',
    description: 'Date d’expiration : 06/2027',
  },
];

const PaymentComponent = ({ onBack }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [payments, setPayments] = useState(initialPayments);
  const [showHistory, setShowHistory] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth <= 744;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fonction pour simuler le chargement
  const simulateDataLoad = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  useEffect(() => {
    simulateDataLoad();
  }, []);

  const handleDelete = (id) => {
    setPayments((prev) => prev.filter((item) => item.id !== id));
  };

  if (showHistory) {
    return (
      <PaymentHistory
        onBack={() => {
          simulateDataLoad();
          setShowHistory(false);
        }}
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#1A1A1A] text-white flex flex-col overflow-y-scroll scrollbar-hide items-center">
      {/* Header avec bouton retour si mobile */}
      <div className="sticky top-0 z-10 px-6 py-4 bg-black text-center font-medium text-lg w-full flex items-center justify-center ">
        {isMobile && onBack && (
          <button onClick={onBack} className="absolute left-4 text-white">
            <FiArrowLeft className="w-6 h-6" />
          </button>
        )}
        Paiement
      </div>

      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col px-6 py-9 space-y-8 max-w-3xl w-full">
          <div>
            <h2 className="text-sm font-semibold">Moyens de paiement</h2>
            <p className="text-sm text-[#A0A0A0] mt-1">
              Ajoute et gère tes moyens de paiement en utilisant notre système
              de paiement sécurisé.
            </p>
          </div>

          <div className="space-y-6">
            {payments.map((item, index) => (
              <div
                key={item.id}
                className={`flex justify-between items-start border-b pb-4 ${
                  index === 0 ? 'mt-6 border-t pt-4' : ''
                }`}
                style={{ borderColor: 'rgba(242, 242, 242, 0.25)' }}
              >
                <div className="flex items-center gap-4">
                  <img src={item.icon} alt={item.type} />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-sm text-[#A0A0A0]">{item.description}</p>
                  </div>
                </div>
                <button
                  className="text-sm text-white underline"
                  onClick={() => handleDelete(item.id)}
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>

          <button className="self-start rounded-full px-6 py-3 text-sm font-medium bg-white text-black">
            Ajouter un moyen de paiement
          </button>

          <div
            onClick={() => setShowHistory(true)}
            className="flex items-center gap-2 text-sm text-white mt-4 cursor-pointer"
          >
            <img src={historyIcon} className="w-4" alt="history icon" />
            <span>Historique des paiements</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentComponent;
