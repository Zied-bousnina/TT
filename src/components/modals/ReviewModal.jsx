import React, { useState, useRef } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import uploadIcon from '../../assets/icons/upload_icon.svg';
import ratingStarNotSelected from '../../assets/icons/rating_star_not selected.svg';
import ratingStarSelected from '../../assets/icons/rating_star_selected.svg';
import { leaveReview } from '../../api/services/ProjectApi';
import dayjs from 'dayjs';
import { useAuth } from '../../contexts/AuthContext';

const ReviewModal = ({ onClose, onConfirm, artisteId, projectId }) => {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);
  const modalRef = useRef(null);

  const { user } = useAuth();

  const handleSendReview = async () => {
    if (!selectedRating) {
      alert("Merci d'ajouter une note avant d’envoyer votre avis.");
      return;
    }

    const avisData = {
      avis: selectedRating,
      message: comment,
      date: dayjs().toISOString(),
    };

    setIsLoading(true);

    const response = await leaveReview({
      token: user.token,
      projectId,
      artistId: artisteId,
      avisData,
      image: selectedImage,
    });

    setIsLoading(false);

    if (response.success) {
      onConfirm?.({
        avis: selectedRating,
        message: comment,
      });
      onClose();
    } else {
      alert('Erreur lors de l’envoi de l’avis.');
    }
  };

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center"
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="rounded-[1.25rem] bg-black shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)] py-4 w-[25.75rem] mx-4 text-white flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-row justify-between items-center px-6 mb-4">
          <div className="w-[2.375rem] h-[2.375rem]" />
          <p className="text-white text-center font-inter text-[1rem] font-semibold leading-normal">
            Ton avis compte
          </p>
          <div
            className="w-[2.375rem] h-[2.375rem] flex items-center justify-center cursor-pointer"
            onClick={onClose}
          >
            <img src={closeIcon} className="w-3 h-3" alt="Fermer" />
          </div>
        </div>

        {/* Contenu */}
        <div className="flex flex-col gap-8 items-center">
          <div className="w-full h-px bg-[#303030]" />

          {/* Étoiles */}
          <div className="w-[19.4375rem]">
            <div className="flex flex-row gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <img
                  key={star}
                  src={
                    hoveredRating >= star || selectedRating >= star
                      ? ratingStarSelected
                      : ratingStarNotSelected
                  }
                  alt={`star-${star}`}
                  className="w-[1.875rem] h-[1.75rem] cursor-pointer transition duration-200"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setSelectedRating(star)}
                />
              ))}
            </div>
          </div>

          {/* Textarea & Upload */}
          <div className="px-6 w-full flex flex-col gap-6">
            <textarea
              rows={4}
              placeholder="Partage ce que tu as pensé de ta séance (optionnel)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#1A1A1A] text-[#F2F2F2]
              placeholder:text-[1rem] placeholder:text-[rgba(242,242,242,0.5)]
              font-inter text-[1rem] font-normal resize-none focus:outline-none"
            />

            <div className="flex items-center gap-4 w-full h-[5rem]">
              {selectedImage && (
                <div className="relative h-[5rem] aspect-square">
                  <img
                    src={URL.createObjectURL(selectedImage)}
                    alt="Aperçu"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                      }
                    }}
                    className="absolute top-0 right-0 bg-black bg-opacity-60 rounded-full w-5 h-5 flex items-center justify-center text-white text-xs"
                    title="Supprimer l'image"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  id="upload-input"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setSelectedImage(e.target.files[0]);
                    }
                  }}
                  className="hidden"
                />
                <label
                  htmlFor="upload-input"
                  className="w-full flex flex-col px-4 py-[0.8rem] justify-center items-center gap-[0.38rem] bg-[#181818] rounded-[1.875rem] cursor-pointer"
                >
                  <img src={uploadIcon} alt="Uploader" />
                  <p className="text-[#F2F2F2] text-center font-inter text-[1rem] font-medium leading-none">
                    {selectedImage ? 'Remplacer l’image' : 'Ajouter une image'}
                  </p>
                </label>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-[#303030]" />
        </div>

        <button
          onClick={handleSendReview}
          disabled={isLoading}
          className="mt-4 px-4 py-3 bg-[#F2F2F2] rounded-full text-black text-[1rem] font-medium font-inter leading-normal mx-6 disabled:opacity-50"
        >
          {isLoading ? 'Envoi en cours...' : 'Envoyer mon avis'}
        </button>
      </div>
    </div>
  );
};

export default ReviewModal;
