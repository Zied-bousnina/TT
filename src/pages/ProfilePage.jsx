import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import ProfileMobileComponent from '../components/profilComponents/ProfileMobileComponent';
import EditProfileComponent from '../components/profilComponents/EditProfileComponent';
import NotificationsComponent from '../components/profilComponents/NotificationsComponent';
import PaymentComponent from '../components/profilComponents/PaymentComponent';
import { useAuth } from '../contexts/AuthContext';
const ProfiePage = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const { user, updateUserNameInContext } = useAuth();

  const isMobile = windowWidth <= 744;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile && activeItem === null) {
      setActiveItem('edit-profile');
    }
  }, [isMobile, activeItem]);

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      {!isMobile && <PageHeader />}

      <div className={`${isMobile ? 'flex' : 'hidden'} flex-1 flex-col`}>
        {activeItem ? (
          <>
            {(() => {
              switch (activeItem) {
                case 'edit-profile':
                  return (
                    <EditProfileComponent
                      onBack={() => setActiveItem(null)}
                      updateUserNameInContext={updateUserNameInContext}
                    />
                  );
                case 'notifications':
                  return (
                    <NotificationsComponent
                      onBack={() => setActiveItem(null)}
                    />
                  );
                case 'payment':
                  return (
                    <PaymentComponent onBack={() => setActiveItem(null)} />
                  );
                default:
                  return <div className="p-6">Aucun contenu disponible.</div>;
              }
            })()}
          </>
        ) : (
          <ProfileMobileComponent
            activeItem={activeItem}
            setActiveItem={setActiveItem}
            user={user}
          />
        )}
      </div>

      <div className={`${isMobile ? 'hidden' : 'flex'} flex-1 overflow-hidden`}>
        <aside className="w-96 flex-shrink-0 border-r border-grey70 h-full overflow-y-scroll scrollbar-hide">
          <ProfileMobileComponent
            activeItem={activeItem}
            setActiveItem={setActiveItem}
            user={user}
          />
        </aside>

        <main className="flex-1 relative">
          {(() => {
            switch (activeItem) {
              case 'edit-profile':
                return (
                  <EditProfileComponent
                    onBack={() => setActiveItem(null)}
                    user={user}
                    updateUserNameInContext={updateUserNameInContext}
                  />
                );
              case 'notifications':
                return (
                  <NotificationsComponent onBack={() => setActiveItem(null)} />
                );
              case 'payment':
                return <PaymentComponent onBack={() => setActiveItem(null)} />;
              default:
                return <div className="p-6">Aucun contenu disponible.</div>;
            }
          })()}
        </main>
      </div>
    </div>
  );
};

export default ProfiePage;
