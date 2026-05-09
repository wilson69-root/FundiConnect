import { Mail, MessageCircle, Phone } from 'lucide-react';

interface ContactSectionProps {
  onChatClick: () => void;
}

export function ContactSection({ onChatClick }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions? Need support? We're here to help you connect with
            the right service providers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Call Us</h3>
            <p className="text-gray-300 mb-2">+254 700 000 000</p>
            <p className="text-gray-400 text-sm">Mon-Fri 8AM-6PM</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Email Us</h3>
            <p className="text-gray-300 mb-2">support@fundiconnect.com</p>
            <p className="text-gray-400 text-sm">We reply within 24 hours</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Chat with AI</h3>
            <button
              onClick={onChatClick}
              className="text-blue-300 hover:text-blue-200 transition-colors"
            >
              Start conversation →
            </button>
            <p className="text-gray-400 text-sm mt-2">Available 24/7</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">
            © 2025 FundiConnect. All rights reserved.
          </p>
          <p className="text-gray-400 mt-4 md:mt-0">Made with ❤️ in Kenya</p>
        </div>
      </div>
    </section>
  );
}
