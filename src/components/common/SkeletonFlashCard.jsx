import React from 'react';

const SkeletonFlashCard = () => {
  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg bg-[#1F1F1F] animate-pulse select-none">
      {/* Image Placeholder */}
      <div className="absolute inset-0 bg-[#2A2A2A]" />

      {/* Dégradé en bas */}
      <div
        className="absolute bottom-0 left-0 w-full z-10 pointer-events-none"
        style={{
          height: '40%',
          background:
            'linear-gradient(to top, rgba(0,0,0,0.50) 10%, transparent 100%)',
        }}
      />

      {/* Infos artiste */}
      <div className="absolute bottom-4 left-4 right-4 z-20 p-3 flex flex-col gap-[0.38rem]">
        <div className="h-4 w-2/3 bg-[#3A3A3A] rounded" />
        <div className="h-3 w-1/3 bg-[#3A3A3A] rounded" />
      </div>

      {/* Bouton favori */}
      <div className="absolute top-2 right-2 w-10 h-10 bg-[#3A3A3A] rounded-full z-20" />
    </div>
  );
};

export default SkeletonFlashCard;
