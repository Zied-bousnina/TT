import React, { useRef, useState } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import addImageIcon from '../../assets/icons/add_image_icon.svg';
import { updateProjectCouverture } from '../../api/services/ProjectApi';
import { useAuth } from '../../contexts/AuthContext';

const CouvertureImageModal = ({ onClose, onConfirm, couverture, projectId }) => {
  const [currentImage, setCurrentImage] = useState(couverture);
  const [newImage, setNewImage] = useState(null);
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);
  const modalRef = useRef(null);

  const { user } = useAuth();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setNewImage(imageUrl);
      setFile(selectedFile);
    }
  };

  const handleModifierClick = () => {
    fileInputRef.current.click();
  };

  const handleSave = async () => {
    if (!file) return;

    setIsLoading(true);
    const result = await updateProjectCouverture({
      projectId,
      token: user.token,
      couvertureFile: file,
    });
    setIsLoading(false);

    if (result.success) {
      setCurrentImage(newImage);
      onConfirm?.(result.data);
      window.location.reload();
      onClose();
    } else {
      alert("❌ Erreur lors de la mise à jour de la couverture");
      console.error(result.message);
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
        className="rounded-[1.25rem] bg-black shadow-[0px_0px_24px_0px_rgba(242,242,242,0.05)] py-4 w-[25rem] mx-4 text-white flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-row justify-between items-center px-6 mb-4">
          <div className="w-[2.375rem] h-[2.375rem]" />
          <p className="text-white text-center font-inter text-[1rem] font-semibold leading-normal">
            Image de couverture
          </p>
          <div
            className="w-[2.375rem] h-[2.375rem] flex items-center justify-center cursor-pointer"
            onClick={onClose}
          >
            <img src={closeIcon} className="w-3 h-3" alt="Fermer" />
          </div>
        </div>

        {/* Contenu */}
        <div className="flex flex-col gap-6 items-center py-4 px-6">
          <img
            src={newImage || currentImage}
            alt="image"
            className="h-[22rem] self-stretch aspect-square rounded-[1.25rem] object-cover shadow-[0px_6px_16px_0px_rgba(0,0,0,0.12)]"
          />
          <p className="text-white font-inter text-[1rem] font-normal leading-normal">
            Personnalise la couverture de ton projet (visible uniquement par toi).
            <br />
            Tu peux y ajouter ton tattoo une fois réalisé.
          </p>
        </div>

        <div className="w-full h-px bg-[#303030]" />

        {/* Footer */}
        <div className="flex flex-row gap-2 px-6">
          <button
            onClick={handleModifierClick}
            className="mt-4 px-4 py-1 rounded-full border border-[#f2f2f2] text-[#f2f2f2] font-medium font-inter leading-normal w-full flex flex-row gap-2 justify-center items-center"
          >
            <div className="w-[2.375rem] h-[2.375rem] p-2 justify-center items-center">
              <img src={addImageIcon} alt="" />
            </div>
            Modifier
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <button
            onClick={handleSave}
            disabled={!file || isLoading}
            className={`mt-4 px-4 py-3 rounded-full text-[1rem] font-medium font-inter leading-normal w-full 
              ${file ? 'bg-[#F2F2F2] text-black' : 'bg-[#D9D9D9] text-[#A0A0A0] cursor-not-allowed'}
            `}
          >
            {isLoading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CouvertureImageModal;
