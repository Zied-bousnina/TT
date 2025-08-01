import React, { useState } from 'react';
import star from '../../assets/icons/rating_start_icon.svg';
import { formatRelativeDate } from '../../utils/dateUtils';

const AvisComponent = ({
  userName,
  userInitial,
  rating,
  date,
  comment,
  imageUrl,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleImageClick = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const validImage =
    imageUrl &&
    imageUrl !== '' &&
    imageUrl !== 'https://easink.onrender.com/uploads/';

  return (
    <>
      <div className="flex flex-col gap-3 rounded-xl w-full max-w-md text-white">
        {/* Header: avatar, name, rating, date */}
        <div className="flex flex-row items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-black text-sm">
            {userInitial}
          </div>

          {/* Name + Meta */}
          <div className="flex flex-col">
            <p className="text-sm font-medium">{userName}</p>
            <div className="flex items-center gap-1 text-xs text-white/70">
              <div className="flex gap-[2px]">
                {[...Array(rating)].map((_, i) => (
                  <img key={i} src={star} alt="star" className="w-3 h-3" />
                ))}
              </div>
              <span className="mx-1">•</span>
              <p>{formatRelativeDate(date)}</p>
            </div>
          </div>
        </div>

        {/* Image + Commentaire */}
        {(validImage || comment) && (
          <div className="flex flex-row gap-2">
            {validImage && (
              <img
                src={imageUrl}
                alt="Commentaire"
                className="w-20 h-20 rounded-md object-cover cursor-pointer"
                onClick={handleImageClick}
              />
            )}
            {comment && <p className="text-sm text-white">{comment}</p>}
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={handleCloseModal}
        >
          <img
            src={imageUrl}
            alt="Full"
            className="max-w-[90%] max-h-[90%] rounded-xl shadow-lg"
          />
        </div>
      )}
    </>
  );
};

export default AvisComponent;
