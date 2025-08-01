import { useState, useRef, useEffect } from 'react';
import EditableField from './EditableField';
import testImage from '../../assets/images/test_image_2.png';
import loaderImage from '../../assets/images/logo-placeholder.svg';
import { FiArrowLeft } from 'react-icons/fi';
import { updateUserName } from '../../api/services/userApi';

const EditProfileComponent = ({ onBack, user, updateUserNameInContext }) => {
  const [name, setName] = useState(user?.prenom);
  const [email, setEmail] = useState('adresse@email.com');
  const [activeField, setActiveField] = useState(null);
  const [profileImage, setProfileImage] = useState(testImage);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 744);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 744);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const changeName = async (newName) => {
    const res = await updateUserName(user.id, newName, user.token);
    if (res.success) {
      updateUserNameInContext(newName); // ✅ update dans AuthContext
      setName(newName); // ✅ update local
    } else {
      alert('❌ Erreur lors de la mise à jour : ' + res.message);
    }
  };

  return (
    <div className="w-full h-full bg-[#1A1A1A] text-white flex flex-col overflow-y-scroll scrollbar-hide">
      {/* Header toujours visible */}
      <div className="sticky top-0 z-10 px-6 py-4 bg-black text-center font-medium text-lg w-full flex items-center justify-center">
        {isMobile && onBack && (
          <button onClick={onBack} className="absolute left-4 text-white">
            <FiArrowLeft className="w-6 h-6" />
          </button>
        )}
        Modifier le profil
      </div>

      {/* Contenu */}
      <div className="flex flex-col px-6 py-9 space-y-2 max-w-3xl w-full mx-auto flex-1">
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <img
              src={loaderImage}
              alt="Chargement..."
              className="w-12 h-12 animate-spin"
            />
          </div>
        ) : (
          <>
            {/* Photo de profil */}
            <div className="flex justify-between items-start pb-4">
              <div className="flex flex-col">
                <span className="text-sm mb-2 text-[#A0A0A0]">
                  Photo de profil
                </span>
                <img
                  src={profileImage}
                  alt="Photo de profil"
                  className="w-20 h-20 rounded-full bg-[#D9D9D9]"
                />
              </div>
              <div>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleImageChange}
                />
                <button
                  className="text-sm text-[#A0A0A0] underline"
                  onClick={() => fileInputRef.current.click()}
                >
                  Modifier
                </button>
              </div>
            </div>

            {/* Prénom */}
            <EditableField
              id="name"
              label="Prénom"
              value={name}
              placeholder="Prénom ou pseudo"
              onSave={(val) => changeName(val)}
              modifText="Modifies ton prénom ou utilises un pseudo."
              validate={(val) =>
                val.trim() === ''
                  ? 'Ce champ ne peut pas être vide.'
                  : val.length < 2
                    ? 'Le prénom doit contenir au moins 2 caractères.'
                    : ''
              }
              activeField={activeField}
              setActiveField={setActiveField}
            />

            {/* Email */}
            <EditableField
              id="email"
              label="Adresse e-mail"
              value={email}
              placeholder="newaddress@email.com"
              onSave={(val) => setEmail(val)}
              modifText="Utilises une adresse à laquelle tu auras toujours accès."
              validate={(val) =>
                val.trim() === ''
                  ? 'Ce champ ne peut pas être vide.'
                  : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
                    ? 'Adresse e-mail invalide.'
                    : ''
              }
              activeField={activeField}
              setActiveField={setActiveField}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default EditProfileComponent;
