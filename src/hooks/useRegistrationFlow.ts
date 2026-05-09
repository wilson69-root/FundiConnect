import { useCallback, useState } from 'react';
import { ProviderRegistrationData } from '../types';
import { databaseService } from '../services/databaseService';
import { enhancedBotService } from '../services/enhancedBotService';
import { AuthUser } from './useAuth';

interface UseRegistrationFlowOptions {
  user: AuthUser | null;
  onRequireAuth: () => void;
  onRegistered?: () => void | Promise<void>;
}

interface UseRegistrationFlowResult {
  isRegistrationModalOpen: boolean;
  registering: boolean;
  openRegistration: () => void;
  closeRegistration: () => void;
  submitRegistration: (data: ProviderRegistrationData) => Promise<void>;
}

/**
 * Encapsulates the provider registration flow: modal state, input validation,
 * persistence, and post-register refresh of downstream caches.
 */
export function useRegistrationFlow({
  user,
  onRequireAuth,
  onRegistered,
}: UseRegistrationFlowOptions): UseRegistrationFlowResult {
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [registering, setRegistering] = useState(false);

  const openRegistration = useCallback(() => {
    if (!user) {
      onRequireAuth();
      return;
    }
    setIsRegistrationModalOpen(true);
  }, [user, onRequireAuth]);

  const closeRegistration = useCallback(() => {
    setIsRegistrationModalOpen(false);
  }, []);

  const submitRegistration = useCallback(
    async (registrationData: ProviderRegistrationData) => {
      if (!user) {
        onRequireAuth();
        return;
      }

      const { hourlyRate, experience } = registrationData.businessInfo;
      if (Number.isNaN(hourlyRate) || Number.isNaN(experience)) {
        alert('Please enter valid numbers for hourly rate and experience.');
        return;
      }

      try {
        setRegistering(true);
        await databaseService.createServiceProvider(registrationData, user.id);
        setIsRegistrationModalOpen(false);

        if (onRegistered) await onRegistered();

        // Small delay lets the DB settle before the bot re-reads providers.
        setTimeout(() => {
          enhancedBotService.refreshProviders();
        }, 2000);

        alert(
          'Registration successful! Welcome to FundiConnect! Your profile is now live and customers can find you immediately through our search and AI assistant.'
        );
      } catch (error) {
        console.error('Error registering provider:', error);
        alert(
          'Error during registration. Please ensure your profile is complete and try again.'
        );
      } finally {
        setRegistering(false);
      }
    },
    [user, onRequireAuth, onRegistered]
  );

  return {
    isRegistrationModalOpen,
    registering,
    openRegistration,
    closeRegistration,
    submitRegistration,
  };
}
