import { useState, useRef } from 'react';
import profileActiveIcon from '../../assets/icons/profil_active.svg';
import profileInactiveIcon from '../../assets/icons/profil_inactive.svg';
import notifActiveIcon from '../../assets/icons/notification_active.svg';
import notifInActiveIcon from '../../assets/icons/notification_inactive.svg';
import paymentActiveIcon from '../../assets/icons/payment_active.svg';
import paymentInActiveIcon from '../../assets/icons/payment_inactive.svg';
import logoutIcon from '../../assets/icons/logout.svg';
import BottomNavBar from '../BottomNavbar';
import { useAuth } from '../../contexts/AuthContext';

const menuItems = [
  {
    id: 'edit-profile',
    label: 'Modifier le profil',
    iconActive: profileActiveIcon,
    iconInactive: profileInactiveIcon,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    iconActive: notifActiveIcon,
    iconInactive: notifInActiveIcon,
  },
  {
    id: 'payment',
    label: 'Paiement',
    iconActive: paymentActiveIcon,
    iconInactive: paymentInActiveIcon,
  },
];

const ProfileMobileComponent = ({ activeItem, setActiveItem, user }) => {
  const listScrollRef = useRef(null);
  
  const { isAuthenticated, logout } = useAuth();


    const handleLogout = () => {
    logout(); // 👈 ça vide le contexte et le localStorage
    console.log('Déconnexion réussie');
  };


  return (
    <div className="relative bg-black text-white w-full mx-auto h-full flex flex-col">
      {/* Carte profil */}
      <div className="mt-6 flex justify-center w-full">
        <div className="w-full rounded-3xl flex flex-col items-center justify-center text-white gap-6 mx-8">
          <div className="px-6 flex flex-col items-center w-full gap-2">
            <div className="w-20 h-20 rounded-full bg-[#D9D9D9]"></div>
            <p className="text-[1.75rem] font-semibold">
              {' '}
              {user?.prenom || 'Utilisateur'}
            </p>
          </div>
        </div>
      </div>

      {/* Liste menu dynamique */}
      <div
        className="my-6 w-full overflow-y-scroll scrollbar-hide"
        ref={listScrollRef}
      >
        <div className="w-full text-white overflow-hidden">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={`flex items-center gap-3 w-full px-8 py-4 ${
                activeItem === item.id ? 'bg-[#252525]' : 'hover:bg-[#2C2C2E]'
              }`}
            >
              <img
                src={
                  activeItem === item.id ? item.iconActive : item.iconInactive
                }
                alt={`${item.label} icon`}
                className="w-5 h-5"
              />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}

          {/* Ligne horizontale */}
          <div className="h-px bg-[#2C2C2E] w-full" />

          {/* Bouton Déconnexion */}
          <button className="flex items-center gap-3 w-full px-8 py-3 hover:bg-[#2C2C2E]" onClick={handleLogout}>
            <img src={logoutIcon} className="w-5 h-5" alt="Se déconnecter" />
            <span className="text-sm">Se déconnecter</span>
          </button>
        </div>
      </div>
      <BottomNavBar page={'profil'} />
    </div>
  );
};

export default ProfileMobileComponent;
