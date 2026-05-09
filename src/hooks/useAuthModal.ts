import { useCallback, useState } from 'react';

export type AuthModalMode = 'signin' | 'signup';

interface UseAuthModalResult {
  isAuthModalOpen: boolean;
  authModalMode: AuthModalMode;
  openSignIn: () => void;
  openSignUp: () => void;
  closeAuthModal: () => void;
}

/**
 * Tiny hook that centralises auth-modal state so pages and other hooks can
 * open the sign-in/up flow without threading state through props.
 */
export function useAuthModal(): UseAuthModalResult {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('signin');

  const openSignIn = useCallback(() => {
    setAuthModalMode('signin');
    setIsAuthModalOpen(true);
  }, []);

  const openSignUp = useCallback(() => {
    setAuthModalMode('signup');
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  return {
    isAuthModalOpen,
    authModalMode,
    openSignIn,
    openSignUp,
    closeAuthModal,
  };
}
