import { Search } from 'lucide-react';
import { ServiceProvider } from '../../types';
import { ProviderCard } from '../ProviderCard';

interface ProviderListProps {
  providers: ServiceProvider[];
  loading: boolean;
  selectedCategory: string;
  onBook: (provider: ServiceProvider) => void;
  onCall: (provider: ServiceProvider) => void;
  onJoinAsProvider?: () => void;
}

export function ProviderList({
  providers,
  loading,
  selectedCategory,
  onBook,
  onCall,
  onJoinAsProvider,
}: ProviderListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-xl p-6 animate-pulse"
          >
            <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
            <div className="h-6 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (providers.length === 0) {
    return (
      <EmptyState onJoinAsProvider={onJoinAsProvider} />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {providers.map((provider) => (
        <ProviderCard
          key={provider.id}
          provider={provider}
          onBook={onBook}
          onCall={onCall}
        />
      ))}
    </div>
  );
}

function EmptyState({ onJoinAsProvider }: { onJoinAsProvider?: () => void }) {
  return (
    <div className="text-center py-20">
      <div className="w-20 h-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
        <Search className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-900 mb-3">
        No providers found
      </h3>
      <p className="text-gray-600 text-lg mb-6">
        Be the first to join our marketplace! Register as a service provider to get started.
      </p>
      {onJoinAsProvider && (
        <button
          onClick={onJoinAsProvider}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          Join as Service Provider - FREE
        </button>
      )}
    </div>
  );
}
