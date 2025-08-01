import { useState, useEffect } from 'react';

const NotificationItem = ({
  id,
  title,
  description,
  activeSetting,
  setActiveSetting,
  hasActiveItem,
  initialValues = { email: true, browser: false },
}) => {
  const isActive = activeSetting === id;

  // Chargement initial depuis localStorage
  const loadFromStorage = (key, fallback) => {
    const stored = localStorage.getItem(`notif-${id}-${key}`);
    return stored !== null ? stored === 'true' : fallback;
  };

  const [emailEnabled, setEmailEnabled] = useState(() =>
    loadFromStorage('email', initialValues.email)
  );
  const [browserEnabled, setBrowserEnabled] = useState(() =>
    loadFromStorage('browser', initialValues.browser)
  );

  // Sauvegarde automatique dans localStorage
  useEffect(() => {
    localStorage.setItem(`notif-${id}-email`, emailEnabled);
  }, [emailEnabled, id]);

  useEffect(() => {
    localStorage.setItem(`notif-${id}-browser`, browserEnabled);
  }, [browserEnabled, id]);

  const getStatusLabel = () => {
    if (emailEnabled && browserEnabled) return 'Activé : E-mail et Push';
    if (emailEnabled) return 'Activé : E-mail uniquement';
    if (browserEnabled) return 'Activé : Push uniquement';
    return 'Désactivé';
  };

  return (
    <div
      className="flex flex-col w-full space-y-3 border-b pb-6 last:border-none"
      style={{ borderColor: 'rgba(242, 242, 242, 0.25)' }}
    >
      <div>
        <h3
          className={`text-sm font-semibold ${!isActive && hasActiveItem ? 'text-[#868686]' : 'text-white'}`}
        >
          {title}
        </h3>
        <p
          className={`text-sm mt-1 ${
            !isActive && hasActiveItem ? 'text-[#505050]' : 'text-[#A0A0A0]'
          }`}
        >
          {description}
        </p>
      </div>

      {isActive ? (
        <div className="flex flex-col gap-4 pt-2 text-sm text-white">
          <div className="flex justify-between items-center">
            <span className="text-white font-medium text-sm">
              Notifications
            </span>
            <button
              onClick={() => setActiveSetting(null)}
              className="text-sm underline"
            >
              Fermer
            </button>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm">E-mail</span>
            <label className="relative inline-flex items-center cursor-pointer w-[3.1875rem] h-[1.9375rem]">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={emailEnabled}
                onChange={() => setEmailEnabled(!emailEnabled)}
              />
              <div className="w-full h-full bg-[#646464] peer-focus:outline-none  rounded-full peer peer-checked:bg-white transition duration-300" />
              <div className="absolute w-[1.75rem] h-[1.75rem] bg-black rounded-full top-[0.125rem] left-[0.125rem] peer-checked:translate-x-[1.25rem] peer-checked:bg-black transition duration-300" />
            </label>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <span className="text-sm">Notifications du navigateur</span>
              <p className="text-xs text-[#888] mt-1">
                Pour utiliser cette fonctionnalité, active les notifications.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer w-[3.1875rem] h-[1.9375rem]">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={browserEnabled}
                onChange={() => setBrowserEnabled(!browserEnabled)}
              />
              <div className="w-full h-full bg-[#646464] peer-focus:outline-none  rounded-full peer peer-checked:bg-white transition duration-300" />
              <div className="absolute w-[1.75rem] h-[1.75rem] bg-black rounded-full top-[0.125rem] left-[0.125rem] peer-checked:translate-x-[1.25rem] peer-checked:bg-black transition duration-300" />
            </label>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-start text-sm pt-2">
          <div className="flex flex-col gap-1">
            <div
              className={`text-sm font-medium ${hasActiveItem ? 'text-[#868686]' : 'text-white'}`}
            >
              Notifications
            </div>

            <p
              className={`text-sm ${
                hasActiveItem ? 'text-[#505050]' : 'text-[#F2F2F280]'
              }`}
            >
              {getStatusLabel()}
            </p>
          </div>

          <button
            className={`text-sm underline ${
              hasActiveItem ? 'text-[#868686]' : 'text-white'
            }`}
            onClick={() => setActiveSetting(id)}
          >
            Modifier
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationItem;
