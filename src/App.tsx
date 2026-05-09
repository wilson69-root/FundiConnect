import { useState, useMemo } from 'react';
import {
  Header,
  HeroSection,
  HowItWorksSection,
  AboutSection,
  ContactSection,
  TabNavigation,
  LoadingScreen,
} from './components/layout';
import { SearchBar, ProviderList } from './components/browse';
import { WhatsAppChat } from './components/WhatsAppChat';
import { CategoryCard } from './components/CategoryCard';
import { ProviderRegistration } from './components/ProviderRegistration';
import { ProviderDashboard } from './components/ProviderDashboard';
import { BookingModal } from './components/BookingModal';
import { AuthModal } from './components/AuthModal';
import { useAuth } from './hooks/useAuth';
import { useProviderData } from './hooks/useProviderData';
import { useBookingFlow } from './hooks/useBookingFlow';
import { useRegistrationFlow } from './hooks/useRegistrationFlow';
import { useAuthModal } from './hooks/useAuthModal';
import { useSupabaseUrlSession } from './hooks/useSupabaseUrlSession';
import { serviceCategories } from './data/mockData';

function App() {
  const { user, loading: authLoading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'browse' | 'chat' | 'dashboard'>(
    'browse'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useSupabaseUrlSession();

  const { isAuthModalOpen, authModalMode, openSignIn, openSignUp, closeAuthModal } =
    useAuthModal();

  const {
    providers,
    loading,
    connectionError,
    refresh: refreshProviders,
  } = useProviderData({
    category: selectedCategory,
    refreshIntervalMs: 30000,
  });

  const {
    selectedProvider,
    isBookingModalOpen,
    openBooking,
    openBookingById,
    closeBooking,
    submitBooking,
  } = useBookingFlow({
    user,
    onRequireAuth: openSignIn,
  });

  const { isRegistrationModalOpen, openRegistration, submitRegistration } =
    useRegistrationFlow({
      user,
      onRequireAuth: openSignUp,
      onRegistered: refreshProviders,
    });

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory((prev) => (prev === categoryId ? '' : categoryId));
    setActiveTab('browse');
  };

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.services.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        provider.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        !selectedCategory ||
        provider.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [providers, searchQuery, selectedCategory]);

  const handleBookProvider = (provider) => openBooking(provider);
  const handleCallProvider = (provider) =>
    window.open(`tel:${provider.phone || '+254700000000'}`, '_self');

  if (authLoading) return <LoadingScreen />;

  const showDashboard = user?.profile?.role === 'provider' && activeTab === 'dashboard';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50">
      <Header
        user={user}
        onSignOut={signOut}
        onSignIn={openSignIn}
        onJoinAsProvider={openRegistration}
        onShowDashboard={() => setActiveTab('dashboard')}
        onCategoryClick={handleCategoryClick}
        onScrollToSection={handleScrollToSection}
      />

      {showDashboard ? (
        <ProviderDashboard provider={null} />
      ) : (
        <>
          <HeroSection
            onBrowse={() => setActiveTab('browse')}
            onChat={() => setActiveTab('chat')}
            onJoinAsProvider={openRegistration}
          />

          <TabNavigation activeTab={activeTab} onChange={setActiveTab} />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            {activeTab === 'browse' ? (
              <div className="space-y-8">
                {connectionError && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                        <span className="text-yellow-800 text-xs">!</span>
                      </div>
                      <p className="text-yellow-800 font-medium">
                        {connectionError}
                      </p>
                    </div>
                    <button
                      onClick={refreshProviders}
                      className="mt-2 text-yellow-700 hover:text-yellow-900 underline text-sm"
                    >
                      Try again
                    </button>
                  </div>
                )}

                <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20">
                  <SearchBar query={searchQuery} onChange={setSearchQuery} />

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
                    {serviceCategories.map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        onClick={handleCategoryClick}
                        isSelected={selectedCategory === category.id}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-3">
                    {selectedCategory
                      ? `${
                          serviceCategories.find((c) => c.id === selectedCategory)
                            ?.name
                        } Providers`
                      : 'Available Service Providers'}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {loading
                      ? 'Loading...'
                      : `${filteredProviders.length} provider${
                          filteredProviders.length !== 1 ? 's' : ''
                        } found`}
                  </p>
                </div>

                <ProviderList
                  providers={filteredProviders}
                  loading={loading}
                  selectedCategory={selectedCategory}
                  onBook={handleBookProvider}
                  onCall={handleCallProvider}
                  onJoinAsProvider={openRegistration}
                />
              </div>
            ) : activeTab === 'chat' ? (
              <div className="space-y-8">
                <div className="text-center mb-12">
                  <h3 className="text-4xl font-bold text-gray-900 mb-6">
                    AI-Powered Assistant
                  </h3>
                  <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
                    Chat with our intelligent assistant to get instant service
                    provider recommendations and quotations. Just describe what
                    you need in simple language!
                  </p>
                </div>
                <div className="max-w-3xl mx-auto">
                  <WhatsAppChat onBookProvider={(id) => openBookingById(id, providers)} />
                </div>
              </div>
            ) : null}
          </main>

          <HowItWorksSection />
          <AboutSection providerCount={providers.length} />
          <ContactSection onChatClick={() => setActiveTab('chat')} />
        </>
      )}

      {/* Modals */}
      {isBookingModalOpen && selectedProvider && (
        <BookingModal
          provider={selectedProvider}
          isOpen={isBookingModalOpen}
          onClose={closeBooking}
          onSubmit={submitBooking}
        />
      )}

      {isRegistrationModalOpen && (
        <ProviderRegistration
          onSubmit={submitRegistration}
          onClose={() => {}}
        />
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        defaultMode={authModalMode}
      />
    </div>
  );
}

export default App;