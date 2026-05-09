import { useCallback, useState } from 'react';
import { BookingData, ServiceProvider } from '../types';
import { databaseService } from '../services/databaseService';
import { AuthUser } from './useAuth';

interface UseBookingFlowOptions {
  user: AuthUser | null;
  onRequireAuth: () => void;
}

interface UseBookingFlowResult {
  selectedProvider: ServiceProvider | null;
  isBookingModalOpen: boolean;
  openBooking: (provider: ServiceProvider) => void;
  openBookingById: (providerId: string, providers: ServiceProvider[]) => void;
  closeBooking: () => void;
  submitBooking: (bookingData: BookingData) => Promise<void>;
}

/**
 * Encapsulates the "book a provider" workflow: modal state, auth gating and
 * the booking + payment persistence calls.
 */
export function useBookingFlow({
  user,
  onRequireAuth,
}: UseBookingFlowOptions): UseBookingFlowResult {
  const [selectedProvider, setSelectedProvider] =
    useState<ServiceProvider | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBooking = useCallback(
    (provider: ServiceProvider) => {
      if (!user) {
        onRequireAuth();
        return;
      }
      setSelectedProvider(provider);
      setIsBookingModalOpen(true);
    },
    [user, onRequireAuth]
  );

  const openBookingById = useCallback(
    (providerId: string, providers: ServiceProvider[]) => {
      const provider = providers.find((p) => p.id === providerId);
      if (provider) openBooking(provider);
    },
    [openBooking]
  );

  const closeBooking = useCallback(() => {
    setIsBookingModalOpen(false);
    setSelectedProvider(null);
  }, []);

  const submitBooking = useCallback(
    async (bookingData: BookingData) => {
      if (!user) return;

      try {
        const booking = await databaseService.createBooking(
          bookingData,
          user.id
        );

        await databaseService.createPayment({
          booking_id: booking.id,
          amount: bookingData.totalCost,
          payment_method: 'mpesa',
          status: bookingData.paymentStatus === 'paid' ? 'paid' : 'pending',
          transaction_id: bookingData.transactionId,
          phone_number: bookingData.contactPhone,
        });

        closeBooking();

        if (bookingData.paymentStatus === 'paid') {
          alert(
            'Booking confirmed! Payment successful. We will contact you shortly to confirm the appointment.'
          );
        } else {
          alert(
            'Booking request submitted! Please complete payment to confirm your appointment.'
          );
        }
      } catch (error) {
        console.error('Error creating booking:', error);
        alert('Error creating booking. Please try again.');
      }
    },
    [user, closeBooking]
  );

  return {
    selectedProvider,
    isBookingModalOpen,
    openBooking,
    openBookingById,
    closeBooking,
    submitBooking,
  };
}
