import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import exploreIcon from '../assets/icons/bottomnav_search_icon.svg';
import exploreActiveIcon from '../assets/icons/bottomnav_active_search_icon.svg';
import heartIcon from '../assets/icons/bottomnav_heart_icon.svg';
import heartActiveIcon from '../assets/icons/bottomnav_active_heart_icon.svg';
import userIcon from '../assets/icons/bottomnav_user_icon.svg';
import userActiveIcon from '../assets/icons/bottomnav_active_user_icon.svg';
import messageIcon from '../assets/icons/message_bottom_inactive_icon.svg';
import messageActiveIcon from '../assets/icons/message_bottom_active.svg';
import projectIcon from '../assets/icons/projects_bootom_inactive_icon.svg';
import projectActiveIcon from '../assets/icons/project_bottom_active.svg';

import LoginMobileComponent from './LoginMobileComponent';
import RegisterMobileComponent from './RegisterMobileComponent';
import { useAuth } from '../contexts/AuthContext';

const BottomNavbar = ({ page, scrollTargetRef }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const navRef = useRef(null);
  const [mode, setMode] = useState('login');
  const [isVisible, setIsVisible] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);
  const lastScrollY = useRef(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 744);

  const baseButtons = [
    {
      key: 'explore',
      label: 'Explorer',
      icon: exploreIcon,
      activeIcon: exploreActiveIcon,
      visibleOn: ['home', 'explore', 'all'],
      path: '/',
    },
    {
      key: 'favorites',
      label: 'Favoris',
      icon: heartIcon,
      activeIcon: heartActiveIcon,
      visibleOn: ['home', 'favorites', 'all'],
      path: '/favoris',
    },
    isAuthenticated && {
      key: 'projects',
      label: 'Projets',
      icon: projectIcon,
      activeIcon: projectActiveIcon,
      visibleOn: ['home', 'projects', 'all'],
      path: '/projects',
    },
    isAuthenticated && {
      key: 'messages',
      label: 'Messages',
      icon: messageIcon,
      activeIcon: messageActiveIcon,
      visibleOn: ['home', 'messages', 'all'],
      path: '/chats',
    },
    {
      key: 'login',
      label: 'Connexion',
      icon: userIcon,
      activeIcon: userActiveIcon,
      visibleOn: ['home', 'login', 'all'],
      custom: true,
      path: '/profil',
      onClick: () => {
        if (isAuthenticated) {
          navigate('/profil');
        } else {
          setMode('login');
          setShowOverlay(true);
        }
      },
    },
  ].filter(Boolean);

  // ✅ Resize listener for isMobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 744);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const targetEl = scrollTargetRef?.current;
    const handleScroll = () => {
      const scrollTop = targetEl ? targetEl.scrollTop : window.scrollY;
      const clientHeight = targetEl
        ? targetEl.clientHeight
        : window.innerHeight;
      const scrollHeight = targetEl
        ? targetEl.scrollHeight
        : document.body.scrollHeight;

      const atBottom = scrollTop + clientHeight >= scrollHeight - 10;
      const scrollingDown = scrollTop > lastScrollY.current;

      if (scrollTop <= 10 || atBottom) {
        setIsVisible(true);
      } else if (scrollingDown) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = scrollTop;
    };

    const el = targetEl || window;
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [scrollTargetRef]);

  const handleClick = (btn) => {
    if (btn.custom && btn.onClick) {
      btn.onClick();
    } else if (btn.path) {
      navigate(btn.path);
      setShowOverlay(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = showOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showOverlay]);

  // ❌ Don't render if screen is too large
  if (!isMobile) return null;

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed bottom-0 left-0 w-full bg-black text-grey30 z-40 transition-transform duration-300 py-[0.62rem] ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex justify-around items-center h-14">
          {baseButtons
            .filter(
              (btn) =>
                btn.visibleOn.includes(page) || btn.visibleOn.includes('all')
            )
            .map((btn) => {
              const isActive = btn.path === location.pathname;
              return (
                <button
                  key={btn.key}
                  onClick={() => handleClick(btn)}
                  className="flex flex-col items-center text-xs"
                >
                  <img
                    src={isActive ? btn.activeIcon : btn.icon}
                    alt={btn.label}
                    className="w-6 mb-2"
                  />
                  <span className={isActive ? 'text-white' : 'text-grey30'}>
                    {btn.label}
                  </span>
                </button>
              );
            })}
        </div>
      </nav>

      {showOverlay && (
        <div className="fixed inset-0 z-[100] bg-black text-white overflow-y-auto p-4 pb-[72px]">
          {mode === 'login' && <LoginMobileComponent setMode={setMode} />}
          {mode === 'register' && <RegisterMobileComponent setMode={setMode} />}
        </div>
      )}
    </>
  );
};

export default BottomNavbar;
