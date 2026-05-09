import { CheckCircle, Search, Star } from 'lucide-react';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            How FundiConnect Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, fast, and reliable service booking in three easy steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110">
              <Search className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">1. Search or Chat</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Browse our marketplace or use our AI assistant to describe your
              service needs in natural language.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110">
              <Star className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">2. Get Matched</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our AI matches you with the best providers based on location,
              ratings, and availability.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">3. Book & Pay</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Review quotations, pay securely with M-Pesa, and enjoy reliable
              service delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
