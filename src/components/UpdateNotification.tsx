import { RefreshCw, X } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';
import { useState } from 'react';

export function UpdateNotification() {
  const { needsUpdate, updateApp } = usePWA();
  const [isDismissed, setIsDismissed] = useState(false);

  const handleUpdate = () => {
    updateApp();
  };

  const handleDismiss = () => {
    setIsDismissed(true);
  };

  if (!needsUpdate || isDismissed) {
    return null;
  }

  return (
    <div className="fixed top-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 animate-in slide-in-from-top-5">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl shadow-2xl p-4 backdrop-blur-sm border border-blue-400/20">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <RefreshCw className="w-6 h-6" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base mb-1">
              Update Tersedia
            </h3>
            <p className="text-sm text-blue-50 mb-3">
              Versi baru aplikasi tersedia. Reload untuk update.
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={handleUpdate}
                className="flex-1 bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Update Sekarang
              </button>
              <button
                onClick={handleDismiss}
                className="px-3 py-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
