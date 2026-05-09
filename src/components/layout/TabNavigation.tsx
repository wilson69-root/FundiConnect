import { MessageCircle, Search } from 'lucide-react';

export type MainTab = 'browse' | 'chat' | 'dashboard';

interface TabNavigationProps {
  activeTab: MainTab;
  onChange: (tab: MainTab) => void;
}

export function TabNavigation({ activeTab, onChange }: TabNavigationProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-wrap justify-center gap-3 bg-white/80 backdrop-blur-lg p-3 rounded-2xl w-fit mx-auto shadow-lg border border-white/20">
        <button
          onClick={() => onChange('browse')}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
            activeTab === 'browse'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
              : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
          }`}
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Browse</span>
          <span className="sm:hidden">Find</span>
        </button>
        <button
          onClick={() => onChange('chat')}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
            activeTab === 'chat'
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg transform scale-105'
              : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">AI Chat</span>
          <span className="sm:hidden">Chat</span>
        </button>
      </div>
    </div>
  );
}
