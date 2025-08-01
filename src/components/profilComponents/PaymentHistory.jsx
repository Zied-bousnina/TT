import { useEffect, useState } from 'react';
import TestImage from '../../assets/images/flash_image_4.png';
import backIcon from '../../assets/icons/back_arrow_icon.svg';
const mockHistory = [
  {
    id: 1,
    date: '21 sept',
    year: 2026,
    method: 'PayPal',
    icon: TestImage,
    info: 'alex***@gmail.com',
    amount: '50,00 €',
  },
  {
    id: 2,
    date: '21 sept',
    year: 2026,
    method: 'Visa 4078',
    icon: TestImage,
    info: 'Visa 4078',
    amount: '50,00 €',
  },
  {
    id: 3,
    date: '21 sept',
    year: 2026,
    method: 'Mastercard 2047',
    icon: TestImage,
    info: 'Mastercard 2047',
    amount: '50,00 €',
  },
  {
    id: 4,
    date: '21 sept',
    year: 2026,
    method: 'PayPal',
    icon: TestImage,
    info: 'alex***@gmail.com',
    amount: '50,00 €',
  },
  {
    id: 5,
    date: '21 sept',
    year: 2025,
    method: 'PayPal',
    icon: TestImage,
    info: 'alex***@gmail.com',
    amount: '50,00 €',
  },
  {
    id: 6,
    date: '21 sept',
    year: 2025,
    method: 'Visa 4078',
    icon: TestImage,
    info: 'Visa 4078',
    amount: '50,00 €',
  },
  {
    id: 7,
    date: '21 sept',
    year: 2025,
    method: 'Mastercard 2047',
    icon: TestImage,
    info: 'Mastercard 2047',
    amount: '50,00 €',
  },
  {
    id: 8,
    date: '21 sept',
    year: 2025,
    method: 'PayPal',
    icon: TestImage,
    info: 'alex***@gmail.com',
    amount: '50,00 €',
  },
];

const PaymentHistory = ({ onBack }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const groupedByYear = mockHistory.reduce((acc, payment) => {
    acc[payment.year] = acc[payment.year] || [];
    acc[payment.year].push(payment);
    return acc;
  }, {});

  return (
    <div className="w-full h-full bg-[#1A1A1A] text-white flex flex-col items-center overflow-y-scroll scrollbar-hide">
      <div className="sticky top-0 z-10 px-6 py-4 bg-black font-medium text-lg w-full text-center">
        <button
          className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-2 text-white text-sm underline"
          onClick={onBack}
        >
          <img src={backIcon} alt="Retour" className="w-4 h-4" />
        </button>
        Historique des paiements
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-full w-full">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col px-6 py-9 max-w-3xl w-full space-y-8">
          {Object.keys(groupedByYear)
            .sort((a, b) => b - a)
            .map((year) => (
              <div key={year} className="space-y-4">
                <p className="text-sm font-[100] text-[#868686]">{year}</p>
                {groupedByYear[year].map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start border-b border-[#2C2C2E] pb-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={item.icon}
                        alt={item.method}
                        className="w-[3.75rem] rounded-xl bg-[#D9D9D9]"
                      />
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium">
                          Paiement effectué le {item.date}.
                        </p>
                        <p className="text-sm text-[#A0A0A0]">{item.info}</p>
                      </div>
                    </div>
                    <span className="text-sm text-white">- {item.amount}</span>
                  </div>
                ))}
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
