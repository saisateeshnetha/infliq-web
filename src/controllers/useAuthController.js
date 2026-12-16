import { useState, useCallback } from 'react';
import { INITIAL_AUTH_STATE } from '../models/AuthModel';

export function useAuthController({ onLoginSuccess }) {
  const [identifier, setIdentifier] = useState(INITIAL_AUTH_STATE.identifier);
  const [password, setPassword] = useState(INITIAL_AUTH_STATE.password);
  const [rememberMe, setRememberMe] = useState(INITIAL_AUTH_STATE.rememberMe);
  const [showPassword, setShowPassword] = useState(false);

  // Registration & Reset Password form states
  const [regMobile, setRegMobile] = useState('');
  const [regOtp, setRegOtp] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  const [resetCode, setResetCode] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleLoginSubmit = useCallback(
    (event) => {
      if (event) event.preventDefault();
      onLoginSuccess?.();
    },
    [onLoginSuccess]
  );

  const handleRegisterSubmit = useCallback((event) => {
    if (event) event.preventDefault();
    setRegSuccess(true);
  }, []);

  const handleResetSubmit = useCallback((event) => {
    if (event) event.preventDefault();
    setResetSuccess(true);
  }, []);

  return {
    identifier,
    setIdentifier,
    password,
    setPassword,
    rememberMe,
    toggleRememberMe: () => setRememberMe((p) => !p),
    showPassword,
    toggleShowPassword: () => setShowPassword((p) => !p),
    handleLoginSubmit,
    regMobile,
    setRegMobile,
    regOtp,
    setRegOtp,
    regUsername,
    setRegUsername,
    regPassword,
    setRegPassword,
    regConfirm,
    setRegConfirm,
    regSuccess,
    setRegSuccess,
    handleRegisterSubmit,
    resetCode,
    setResetCode,
    resetPassword,
    setResetPassword,
    resetConfirm,
    setResetConfirm,
    resetSuccess,
    setResetSuccess,
    handleResetSubmit,
  };
}
