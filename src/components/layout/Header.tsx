import { useState } from 'react';
import {
  ChevronDown,
  LogOut,
  Menu,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { serviceCategories } from '../../data/mockData';
import { AuthUser } from '../../hooks/useAuth';

interface HeaderProps {
  user: AuthUser | null;
  onSignOut: () => void;
  onSignIn: () => void;
  onJoinAsProvider: () => void;
  onShowDashboard: () => void;
  onCategoryClick: (categoryId: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Header({
  user,
  onSignOut,
  onSignIn,
  onJoinAsProvider,
  onShowDashboard,
  onCategoryClick,
  onScrollToSection,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);

  const handleScroll = (id: string) => {
    onScrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white/90 backdrop-blur-lg shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                  FundiConnect
                </h1>
                <p className="text-xs text-gray-500 hidden sm:block">
                  AI-Powered Service Marketplace
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              <div className="relative">
                <button
                  onClick={() => setShowServicesDropdown((v) => !v)}
                  className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-blue-50"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      showServicesDropdown ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showServicesDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                    <div className="px-4 py-2 text-sm font-semibold text-gray-500 border-b border-gray-100">
                      Available Services
                    </div>
                    {serviceCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          onCategoryClick(category.id);
                          setShowServicesDropdown(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors flex items-center space-x-3"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                        >
                          <span className="text-white text-sm">🔧</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {category.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {category.description}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleScroll('how-it-works')}
                className="text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-blue-50"
              >
                How it Works
              </button>
              <button
                onClick={() => handleScroll('about')}
                className="text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-blue-50"
              >
                About
              </button>
              <button
                onClick={() => handleScroll('contact')}
                className="text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-blue-50"
              >
                Contact
              </button>

              <div className="flex items-center space-x-3 ml-6 border-l border-gray-200 pl-6">
                {user ? (
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {user.profile?.full_name || user.email}
                      </span>
                    </div>
                    {user.profile?.role === 'provider' && (
                      <button
                        onClick={onShowDashboard}
                        className="text-blue-600 hover:text-blue-700 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
                      >
                        Dashboard
                      </button>
                    )}
                    <button
                      onClick={onSignOut}
                      className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={onJoinAsProvider}
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2.5 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-medium"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Join FREE</span>
                    </button>
                    <button
                      onClick={onSignIn}
                      className="text-blue-600 hover:text-blue-700 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
                    >
                      Sign In
                    </button>
                  </>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-lg">
              <div className="flex flex-col space-y-3">
                <div className="border-b border-gray-100 pb-3 mb-3">
                  <p className="text-sm font-semibold text-gray-500 mb-2">
                    Services
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {serviceCategories.slice(0, 4).map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          onCategoryClick(category.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-left p-2 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          {category.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleScroll('how-it-works')}
                  className="text-left text-gray-600 hover:text-blue-600 transition-colors font-medium py-2"
                >
                  How it Works
                </button>
                <button
                  onClick={() => handleScroll('about')}
                  className="text-left text-gray-600 hover:text-blue-600 transition-colors font-medium py-2"
                >
                  About
                </button>
                <button
                  onClick={() => handleScroll('contact')}
                  className="text-left text-gray-600 hover:text-blue-600 transition-colors font-medium py-2"
                >
                  Contact
                </button>

                <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
                  {user ? (
                    <>
                      <div className="text-sm text-gray-600">
                        Welcome, {user.profile?.full_name || user.email}
                      </div>
                      {user.profile?.role === 'provider' && (
                        <button
                          onClick={() => {
                            onShowDashboard();
                            setIsMobileMenuOpen(false);
                          }}
                          className="text-blue-600 hover:text-blue-700 transition-colors font-medium py-2 text-left"
                        >
                          Provider Dashboard
                        </button>
                      )}
                      <button
                        onClick={() => {
                          onSignOut();
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-red-600 hover:text-red-700 transition-colors font-medium py-2 text-left"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          onJoinAsProvider();
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Join FREE</span>
                      </button>
                      <button
                        onClick={() => {
                          onSignIn();
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-blue-600 hover:text-blue-700 transition-colors font-medium py-2"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Click outside to close dropdowns */}
      {showServicesDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowServicesDropdown(false)}
        />
      )}
    </>
  );
}
