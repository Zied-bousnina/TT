import React, { useState } from 'react';
import MapView from '../MapView';

const AddressSection = ({ shops }) => {
  console.log('📍 Shops reçus en props :', shops);
  const [currentShopIndex, setCurrentShopIndex] = useState(0);

  // Sécurité : si shops est vide ou null
  if (!shops || shops.length === 0) {
    return (
      <div className="text-white font-inter text-base">
        Aucune adresse disponible
      </div>
    );
  }

  const currentShop = shops[currentShopIndex];

  return (
    <>
      <div className="flex flex-col gap-6 w-full" id="adresse">
        <div className="flex items-start">
          <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-normal">
            Adresse
          </p>
        </div>
        <div className="flex justify-between">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {shops.map((shop, index) => {
              const active = currentShopIndex === index;

              return (
                <button
                  key={shop.id || index}
                  onClick={() => setCurrentShopIndex(index)}
                  className={`flex flex-col items-center justify-center gap-1 px-6 py-3 text-center transition rounded-full
                    ${
                      active
                        ? 'bg-[#444444]/50 border-2 border-[#F2F2F2]'
                        : 'bg-transparent border border-[rgba(242,242,242,0.5)]'
                    }`}
                >
                  <p
                    className={`text-[1rem] font-inter leading-normal max-w-[7.5rem] truncate ${
                      active
                        ? 'font-semibold text-[#F2F2F2]'
                        : 'font-normal text-[#F2F2F2]'
                    }`}
                  >
                    {shop.name}
                  </p>
                  <p
                    className={`text-[0.875rem] font-inter leading-normal ${
                      active
                        ? 'font-semibold text-[rgba(242,242,242,0.7)]'
                        : 'font-normal text-[rgba(242,242,242,0.5)]'
                    }`}
                  >
                    {shop.ville}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Galerie d’images du shop sélectionné */}
        <div className="w-full overflow-hidden min-h-[15.16669rem]">
          <div className="flex overflow-x-auto gap-2 scrollbar-hide scroll-smooth">
            {(currentShop.images || []).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Shop ${index}`}
                className="shop-image object-cover rounded-xl"
              />
            ))}
          </div>
        </div>

        <MapView
          lat={currentShop.lat}
          lng={currentShop.lng}
          label={currentShop.name}
        />
      </div>

      <button
  className="text-[#F2F2F2] font-inter text-base font-medium leading-normal bg-black px-6 py-3 rounded-full"
  onClick={() => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${currentShop.lat},${currentShop.lng}&destination_place_id=`;
    window.open(url, '_blank');
  }}
>
  Obtenir l'itinéraire
</button>

    </>
  );
};

export default AddressSection;
