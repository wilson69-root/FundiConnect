import { useCallback, useEffect, useRef, useState } from 'react';
import { ServiceProvider } from '../types';
import { databaseService } from '../services/databaseService';
import { enhancedBotService } from '../services/enhancedBotService';
import { supabase } from '../lib/supabase';

interface UseProviderDataOptions {
  category?: string;
  /** Auto-refresh interval in ms. Set to 0 or undefined to disable. */
  refreshIntervalMs?: number;
}

interface UseProviderDataResult {
  providers: ServiceProvider[];
  loading: boolean;
  connectionError: string | null;
  refresh: () => Promise<void>;
}

/**
 * Custom hook that owns the provider list: initial load, category-filtered
 * fetch, background refresh and bot-service sync. Replaces the inline
 * provider-loading logic that used to live inside App.tsx.
 */
export function useProviderData({
  category,
  refreshIntervalMs,
}: UseProviderDataOptions = {}): UseProviderDataResult {
  const [providers, setProviders] = useState<ServiceProvider[]>([]);
  const [loading, setLoading] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  // Track loading state in a ref so the interval callback can read the latest
  // value without forcing us to re-create the interval on every state change.
  const loadingRef = useRef(loading);
  loadingRef.current = loading;

  const categoryRef = useRef(category);
  categoryRef.current = category;

  const loadProviders = useCallback(async () => {
    try {
      setLoading(true);
      setConnectionError(null);

      // Probe Supabase before hitting the providers endpoint so we can surface
      // a clear connection error instead of a generic failure.
      const { error: testError } = await supabase
        .from('service_categories')
        .select('count')
        .limit(1);

      if (testError) {
        console.error('Supabase connection error:', testError);
        setConnectionError(
          'Database connection failed. Please check your connection and try again.'
        );
        return;
      }

      const data = await databaseService.getServiceProviders({
        category: categoryRef.current || undefined,
      });

      setProviders(data);

      // Keep the AI assistant in sync with the freshest provider list.
      enhancedBotService.updateProviders(data);
      await enhancedBotService.refreshProviders();
    } catch (error) {
      console.error('Error loading providers:', error);
      setConnectionError(
        'Failed to load providers. Please check your connection.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload whenever the selected category changes (including initial mount).
  useEffect(() => {
    loadProviders();
  }, [category, loadProviders]);

  // Background refresh, decoupled from the category effect so changing
  // categories doesn't reset the timer.
  useEffect(() => {
    if (!refreshIntervalMs || refreshIntervalMs <= 0) return;

    const interval = setInterval(() => {
      if (!loadingRef.current) {
        loadProviders();
      }
    }, refreshIntervalMs);

    return () => clearInterval(interval);
  }, [refreshIntervalMs, loadProviders]);

  return {
    providers,
    loading,
    connectionError,
    refresh: loadProviders,
  };
}
