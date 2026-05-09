import { MessageCircle, Search } from 'lucide-react';

interface HeroSectionProps {
  onBrowse: () => void;
  onChat: () => void;
  onJoinAsProvider: () => void;
}

export function HeroSection({
  onBrowse,
  onChat,
  onJoinAsProvider,
}: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-emerald-600 text-white py-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find Trusted Service Providers
            <span className="block text-2xl md:text-3xl mt-4 text-blue-100 font-light">
              Instantly with AI-Powered Matching
            </span>
          </h2>
          <p className="text-lg md:text-xl mb-10 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Connect with verified professionals for all your service needs. Get
            instant quotations through our AI assistant or browse our curated
            marketplace.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
            <button
              onClick={onBrowse}
              className="group bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl min-w-[200px] text-lg"
            >
              <Search className="w-6 h-6 group-hover:animate-pulse" />
              <span>Find Providers</span>
            </button>
            <button
              onClick={onChat}
              className="group bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl min-w-[200px] text-lg"
            >
              <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
              <span>Chat with AI</span>
            </button>
          </div>

          <div className="mt-6">
            <button
              onClick={onJoinAsProvider}
              className="text-blue-100 hover:text-white transition-colors font-medium text-lg underline decoration-2 underline-offset-4"
            >
              Are you a service provider? Join us FREE →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
