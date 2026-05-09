import { CheckCircle } from 'lucide-react';

interface AboutSectionProps {
  providerCount: number;
}

export function AboutSection({ providerCount }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-gradient-to-br from-gray-50 to-blue-50 py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About FundiConnect
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              FundiConnect is Kenya's leading AI-powered service marketplace,
              connecting customers with trusted, verified service providers
              across the country.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our intelligent matching system ensures you find the right
              professional for your needs, whether it's plumbing, cleaning,
              electrical work, or any other service.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {providerCount}+
                </div>
                <div className="text-gray-600">Registered Providers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">
                  24/7
                </div>
                <div className="text-gray-600">AI Assistant Available</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-semibold mb-6">
              Why Choose FundiConnect?
            </h3>
            <div className="space-y-4">
              <Feature
                title="Verified Professionals"
                description="All providers are background-checked and verified"
              />
              <Feature
                title="AI-Powered Matching"
                description="Smart algorithms find the perfect provider for your needs"
              />
              <Feature
                title="Secure Payments"
                description="Pay safely with M-Pesa integration"
              />
              <Feature
                title="24/7 Support"
                description="Our AI assistant is always available to help"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start space-x-3">
      <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
