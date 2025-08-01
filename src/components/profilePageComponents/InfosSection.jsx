import React from 'react';

const InfosSection = ({ informations }) => {
  const {
    minTarif,
    hourlyTarif,
    pasTatoue = [],
    specialites = [],
  } = informations || {};

  return (
    <div className="flex flex-col w-full gap-6" id="infos">
      <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-normal">
        Informations
      </p>

      <div className="flex flex-row justify-between items-start flex-wrap gap-6">
        {/* Tarif minimum */}
        <div className="flex flex-col gap-3">
          <p className="text-white text-center font-inter text-base font-semibold leading-normal">
            Tarif minimum
          </p>
          <div className="flex gap-[0.38rem]">
            <span className="bg-[#414141] px-[0.62rem] py-[0.31rem] rounded-full text-[#F2F2F2] text-center font-inter text-[0.75rem] font-normal leading-normal">
              {minTarif} €
            </span>
          </div>
        </div>

        {/* Tarif horaire */}
        <div className="flex flex-col gap-3 items-start">
          <p className="text-white text-center font-inter text-base font-semibold leading-normal">
            Tarif horaire
          </p>
          <div className="flex gap-[0.38rem]">
            <span className="bg-[#414141] px-[0.62rem] py-[0.31rem] rounded-full text-[#F2F2F2] text-center font-inter text-[0.75rem] font-normal leading-normal">
              {hourlyTarif} €
            </span>
          </div>
        </div>

        {/* Je ne tatoue pas */}
        <div className="flex flex-col gap-3 items-start">
          <p className="text-white text-center font-inter text-base font-semibold leading-normal">
            Je ne tatoue pas
          </p>
          <div className="flex flex-wrap gap-[0.38rem]">
            {pasTatoue.map((zone, idx) => (
              <span
                key={idx}
                className="bg-[#414141] px-[0.62rem] py-[0.31rem] rounded-full text-[#F2F2F2] text-center font-inter text-[0.75rem] font-normal leading-normal"
              >
                {zone}
              </span>
            ))}
          </div>
        </div>

        {/* Spécialités */}
        <div className="flex flex-col gap-3 items-start">
          <p className="text-white text-center font-inter text-base font-semibold leading-normal">
            Langues
          </p>
          <div className="flex flex-wrap gap-[0.38rem]">
            {specialites.map((spec, idx) => (
              <span
                key={idx}
                className="bg-[#414141] px-[0.62rem] py-[0.31rem] rounded-full text-[#F2F2F2] text-center font-inter text-[0.75rem] font-normal leading-normal"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfosSection;
