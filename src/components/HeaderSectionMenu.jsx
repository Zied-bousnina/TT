import React, { useState, useEffect } from 'react';
import menu from '../assets/icons/menu_icon.svg';
import UserMenu from './UserMenu';
import LoginModal from './modals/LoginModal';
import RegisterModal from './modals/RegisterModal';
import ConfirmEmailModal from './modals/ConfirmEmailModal';
import ForgetPasswordModal from './modals/ForgetPasswordModal';
import OtpForgetPasswordModal from './modals/OtpForgetPasswordModal';
import NewPasswordModal from './modals/NewPasswordModal';
import PasswordChangedModal from './modals/PasswordChangedModal';
import { useAuth, getUser } from '../contexts/AuthContext';

const HeaderSectionMenu = () => {
  const { isAuthenticated } = useAuth();
  const [instanceKey, setInstanceKey] = useState(0); // pour forcer le reset du composant
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth <= 744;

  useEffect(() => {
    setInstanceKey((prev) => prev + 1); // force un remount sur changement auth
  }, [isAuthenticated]);

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showConfirmEmail, setShowConfirm] = useState(false);
  const [showForgetPassword, setShowForgetPassword] = useState(false);
  const [showOtpForgetPassword, setShowOtpForgetPassword] = useState(false);
  const [showNewPasswordModal, setShowNewPasswordModal] = useState(false);
  const [passwordChangedModal, setPasswordChangedModal] = useState(false);
  const [emailUserToConfirm, setEmailUserToConfirm] = useState('');
  const [emailUserToChangePassword, setEmailUserToChangePassword] =
    useState('');
  const [tokenWithWichChangePassword, setTokenWithWichChangePassword] =
    useState('');
  const [userIdWithWichChangePassword, setUserIdWithWichChangePassword] =
    useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const userId = getUser()?.id;

  const user = getUser();
  const initials = (() => {
    if (!user?.prenom) return 'U';
    const parts = user.prenom.trim().split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  })();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!userId) return;

    let ws;
    let reconnectInterval;

    const connectWebSocket = () => {
      ws = new WebSocket(`wss://easink.onrender.com/ws/unread/${userId}`);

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

      ws.onerror = (err) => {
        console.warn('⚠️ WebSocket erreur détectée (peut être temporaire)');
      };

      ws.onclose = (event) => {
        console.warn(
          '🔌 WebSocket fermé, tentative de reconnexion dans 5s...',
          event.reason
        );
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
  }, [userId]);

  useEffect(() => {
    if (showLogin) {
      setShowRegister(false);
      setShowConfirm(false);
      setShowForgetPassword(false);
    } else if (showRegister) {
      setShowLogin(false);
      setShowConfirm(false);
      setShowForgetPassword(false);
    } else if (showConfirmEmail) {
      setShowLogin(false);
      setShowRegister(false);
      setShowForgetPassword(false);
    } else if (showForgetPassword) {
      setShowLogin(false);
      setShowRegister(false);
      setShowConfirm(false);
    }
  }, [showLogin, showRegister, showConfirmEmail, showForgetPassword]);

  if (isMobile) return null;

  return (
    <div key={instanceKey}>
      {!isAuthenticated ? (
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-grey90"
          >
            <img src={menu} alt="Menu" className="w-4 h-4" />
          </button>

          <UserMenu
            showUserMenu={showUserMenu}
            setShowUserMenu={setShowUserMenu}
            onLoginClick={() => setShowLogin(true)}
            onRegisterClick={() => setShowRegister(true)}
          />

          {showLogin && (
            <LoginModal
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              setShowForgetPassword={setShowForgetPassword}
              setShowRegister={setShowRegister}
              setEmailUserToConfirm={setEmailUserToConfirm}
              setShowConfirm={setShowConfirm}
            />
          )}
          {showRegister && (
            <RegisterModal
              showRegister={showRegister}
              setShowRegister={setShowRegister}
              setShowLogin={setShowLogin}
              setShowConfirm={setShowConfirm}
              setEmailUserToConfirm={setEmailUserToConfirm}
            />
          )}
          {showConfirmEmail && (
            <ConfirmEmailModal
              setShowConfirm={setShowConfirm}
              emailUserToConfirm={emailUserToConfirm}
            />
          )}
          {showForgetPassword && (
            <ForgetPasswordModal
              setShowForgetPassword={setShowForgetPassword}
              setShowLogin={setShowLogin}
              setShowOtpForgetPassword={setShowOtpForgetPassword}
              setEmailUserToChangePassword={setEmailUserToChangePassword}
            />
          )}
          {showOtpForgetPassword && (
            <OtpForgetPasswordModal
              setShowOtpForgetPassword={setShowOtpForgetPassword}
              setShowNewPasswordModal={setShowNewPasswordModal}
              emailUserToChangePassword={emailUserToChangePassword}
              setTokenWithWichChangePassword={setTokenWithWichChangePassword}
              setUserIdWithWichChangePassword={setUserIdWithWichChangePassword}
            />
          )}
          {showNewPasswordModal && (
            <NewPasswordModal
              setShowNewPasswordModal={setShowNewPasswordModal}
              setPasswordChangedModal={setPasswordChangedModal}
              tokenWithWichChangePassword={tokenWithWichChangePassword}
              userIdWithWichChangePassword={userIdWithWichChangePassword}
            />
          )}
          {passwordChangedModal && (
            <PasswordChangedModal
              setPasswordChangedModal={setPasswordChangedModal}
              setShowLogin={setShowLogin}
            />
          )}
        </div>
      ) : (
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="relative w-10 h-10 rounded-full bg-[#808080] text-white text-sm font-bold flex items-center justify-center hover:scale-105 transition"
          >
            {initials}
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 text-xs font-semibold rounded-full bg-red-700 text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <UserMenu
            showUserMenu={showUserMenu}
            setShowUserMenu={setShowUserMenu}
          />
        </div>
      )}
    </div>
  );
};

export default HeaderSectionMenu;
