import React from 'react';

const SkeletonTattooCard = () => {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-[#1F1F1F] animate-pulse w-full aspect-[307.2/384] select-none">
      {/* Image Placeholder */}
      <div className="w-full h-full relative">
        <div className="absolute inset-0 bg-[#2A2A2A]" />

        {/* Slide buttons placeholders */}
        <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-[#3a3a3a] rounded-full opacity-40" />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-[#3a3a3a] rounded-full opacity-40" />
      </div>

      {/* Badge Placeholder */}
      <div className="absolute top-4 left-4 h-6 w-20 bg-[#3A3A3A] rounded-full" />

      {/* Favorite Heart Placeholder */}
      <div className="absolute top-2 right-2 w-10 h-10 bg-[#3A3A3A] rounded-full" />

      {/* Bottom Gradient & Info */}
      <div className="absolute bottom-0 w-full z-10 p-6 flex flex-col gap-3 bg-gradient-to-b from-transparent to-black">
        <div className="flex justify-center gap-1 mb-2">
          {Array(3)
            .fill()
            .map((_, i) => (
              <span key={i} className="w-2 h-2 bg-[#3A3A3A] rounded-full" />
            ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <div className="h-4 w-2/3 bg-[#3A3A3A] rounded" />
            <div className="h-3 w-1/3 bg-[#3A3A3A] rounded" />
          </div>

          <div className="flex gap-4 mt-1">
            <div className="h-3 w-1/4 bg-[#3A3A3A] rounded" />
            <div className="h-3 w-1/3 bg-[#3A3A3A] rounded" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonTattooCard;
