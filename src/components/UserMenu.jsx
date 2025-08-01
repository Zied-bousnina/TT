import { useState, useEffect, useRef } from 'react';
import favorisIcon from '../assets/icons/favoris_menu_icon.svg';
import projectsIcon from '../assets/icons/projects_menu_icon.svg';
import messagesIcon from '../assets/icons/messages_menu_icon.svg';
import profilIcon from '../assets/icons/profil_menu_icon.svg';
import artistes from '../assets/icons/articles.svg';
import logoutIcon from '../assets/icons/logout_menu_icon.svg';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserMenu = ({
  showUserMenu,
  setShowUserMenu,
  onLoginClick,
  onRegisterClick,
}) => {
  const userMenuRef = useRef(null);
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  
  const [unreadCount, setUnreadCount] = useState(0);
  
  const handleLogout = () => {
    logout(); // Vide le contexte et le localStorage
    console.log('Déconnexion réussie');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    const handleResize = () => setShowUserMenu(false);

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, [setShowUserMenu]);

  useEffect(() => {
    if (!user?.id) return;

    let ws;
    let reconnectInterval;

    const connectWebSocket = () => {
      ws = new WebSocket(`wss://easink.onrender.com/ws/unread/${user.id}`);

      ws.onopen = () => {
        console.log('🟢 WebSocket connecté');
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'unread_count') {
            setUnreadCount(data.count);
          }
        } catch (error) {
          console.error('❌ Erreur parsing WebSocket message:', error);
        }
      };

      ws.onerror = () => {
        console.warn('⚠️ WebSocket erreur détectée');
      };

      ws.onclose = (event) => {
        console.warn('🔌 WebSocket fermé. Reconnexion dans 5s...', event.reason);
        reconnectInterval = setTimeout(() => {
          connectWebSocket();
        }, 5000);
      };
    };

    connectWebSocket();

    return () => {
      if (ws) ws.close();
      if (reconnectInterval) clearTimeout(reconnectInterval);
    };
  }, [user?._id]);

  if (!showUserMenu) return null;

  // 🎯 Définir les items du menu pour utilisateur authentifié
  const authenticatedMenuItems = [
    {
      label: 'Favoris',
      icon: favorisIcon,
      onClick: () => navigate('/favoris'),
    },
    {
      label: 'Projets',
      icon: projectsIcon,
      onClick: () => navigate('/projects'),
    },
    {
      label: 'Messages',
      icon: messagesIcon,
      onClick: () => navigate('/chats'),
      badge: unreadCount, // Affichage dynamique du badge de messages non lus
    },
    {
      label: 'Profil',
      icon: profilIcon,
      onClick: () => {
        navigate('/profil');
      },
    },
  ];

  return (
    <div
      ref={userMenuRef}
      className="absolute right-0 top-full mt-3 w-52 bg-black/60 backdrop-blur-sm text-white p-3 rounded-2xl z-50 shadow-lg px-6"
    >
      <ul className="space-y-2">
        {isAuthenticated ? (
          authenticatedMenuItems.map(({ label, icon, onClick, badge }) => (
            <li
              key={label}
              className="relative flex items-center gap-3 w-full py-2 text-sm text-white cursor-pointer hover:bg-grey80 rounded-md transition"
              onClick={() => {
                setShowUserMenu(false);
                onClick();
              }}
            >
              <img src={icon} alt={label} />
              <span>{label}</span>
              {badge > 0 && (
                <span className="absolute right-3 bg-red-700 text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center text-white">
                  {badge}
                </span>
              )}
            </li>
          ))
        ) : (
          <>
            <li
              className="text-sm font-medium cursor-pointer"
              onClick={() => {
                onLoginClick();
                setShowUserMenu(false);
              }}
            >
              Se connecter
            </li>
            <li
              className="text-sm font-medium cursor-pointer"
              onClick={() => {
                onRegisterClick();
                setShowUserMenu(false);
              }}
            >
              Créer un compte
            </li>
          </>
        )}
      </ul>

      <hr className="my-4 border-white" />

      {isAuthenticated ? (
        <div
          onClick={handleLogout}
          className="flex items-start gap-2 cursor-pointer"
        >
          <img src={logoutIcon} alt="" />
          <span>Se déconnecter</span>
        </div>
      ) : (
        <div className="flex items-start gap-2 cursor-pointer">
          <img src={artistes} alt="Tatoueur" className="w-8 h-8 mt-1" />
          <div className="text-xs leading-tight">
            <p className="font-semibold">Vous êtes tatoueurs ?</p>
            <p>Rejoignez PlaceHolder gratuitement.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
