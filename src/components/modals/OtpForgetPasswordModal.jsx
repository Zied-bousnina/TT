import { useState, useRef } from 'react';
import closeIcon from '../../assets/icons/Icon_close.svg';
import OtpInput from '../forms/OtpInput';
import ModalSpinner from '../common/ModalSpinner';
import { forgotPassword, verifyOtp } from '../../api/services/AuthApi';

const OtpForgetPasswordModal = ({
  setShowOtpForgetPassword,
  setShowNewPasswordModal,
  emailUserToChangePassword,
  setTokenWithWichChangePassword,
  setUserIdWithWichChangePassword,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [setFieldError, setSetFieldError] = useState(() => () => {});
  const modalRef = useRef();

  const handleOtpSubmit = async (otpCode) => {
    setIsLoading(true);

    const response = await verifyOtp({
      email: emailUserToChangePassword,
      otp: otpCode,
    });

    setIsLoading(false);

    if (response.success) {
      setTokenWithWichChangePassword(response.token);
      setUserIdWithWichChangePassword(response.user._id);
      setShowNewPasswordModal(true);
      setShowOtpForgetPassword(false);
    } else {
      console.warn('❌ OTP invalide :', response.message);

      if (setFieldError) {
        setFieldError(response.message);
      }
    }
  };

  const handleResendOtp = async () => {
    setIsLoading(true);
    const response = await forgotPassword({ email: emailUserToChangePassword });
    setIsLoading(false);

    if (!response.success && setFieldError) {
      setFieldError(response.message);
    }
  };

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setShowOtpForgetPassword(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="bg-black text-white rounded-2xl p-8 w-[35.5rem] shadow-lg relative overflow-hidden flex flex-col items-center"
        onClick={(e) => e.stopPropagation()} // ⛔ empêche la propagation du clic vers le fond
      >
        {isLoading && <ModalSpinner />}

        <div className="flex flex-row justify-between w-full items-center pb-8">
          <div />
          <p className="text-[#F2F2F2] font-inter text-[1.5rem] font-semibold leading-none">
            C’est envoyé
          </p>
          <button
            onClick={() => setShowOtpForgetPassword(false)}
            className="text-white p-2 rounded-full hover:bg-white/10 transition z-10"
          >
            <img src={closeIcon} alt="Fermer" />
          </button>
        </div>

        <p className="text-[#F2F2F2] text-center font-inter text-[1rem] font-normal leading-none self-stretch mb-8">
          Un code à 4 chiffres a été envoyé à<br />
          <span className="font-semibold">{emailUserToChangePassword}</span>
        </p>

        <OtpInput
          onSubmit={handleOtpSubmit}
          onResend={handleResendOtp}
          onErrorSetter={setSetFieldError}
        />
      </div>
    </div>
  );
};

export default OtpForgetPasswordModal;
