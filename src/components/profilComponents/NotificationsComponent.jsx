import { useState, useEffect } from 'react';
import NotificationItem from './NotificationItem';
import { FiArrowLeft } from 'react-icons/fi';

const notificationSettings = [
  {
    id: 'projects',
    title: 'Activité des projets',
    description: 'Sois notifié du changement de statut de tes projets.',
  },
  {
    id: 'reminders',
    title: 'Rappels',
    description: 'Reçois des rappels importants sur tes projets en cours.',
  },
  {
    id: 'messages',
    title: 'Messages avec ton artiste',
    description: 'Reste en contact avec ton artiste avant et après ta séance.',
  },
];

const NotificationsComponent = ({ onBack }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSetting, setActiveSetting] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 744);
  const hasActiveItem = activeSetting !== null;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 744);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full h-full bg-[#1A1A1A] text-white flex flex-col overflow-y-scroll scrollbar-hide">
      {/* Header toujours visible */}
      <div className="sticky top-0 z-10 px-6 py-4 bg-black text-center font-medium text-lg w-full flex items-center justify-center">
        {isMobile && onBack && (
          <button onClick={onBack} className="absolute left-4 text-white">
            <FiArrowLeft className="w-6 h-6" />
          </button>
        )}
        Notifications
      </div>

      {/* Contenu */}
      <div className="flex flex-col px-6 py-9 space-y-8 max-w-3xl w-full mx-auto flex-1">
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        ) : (
          notificationSettings.map((notif) => (
            <NotificationItem
              key={notif.id}
              id={notif.id}
              title={notif.title}
              description={notif.description}
              activeSetting={activeSetting}
              setActiveSetting={setActiveSetting}
              hasActiveItem={hasActiveItem}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsComponent;
