import { Users } from 'lucide-react';

export function LoadingScreen({ message = 'Initializing...' }: { message?: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Users className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">FundiConnect</h2>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  );
}
