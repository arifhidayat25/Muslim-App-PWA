import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';

export function InstallPrompt() {
  const { isInstallable, isInstalled, promptInstall } = usePWA();
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('pwa-install-dismissed');
    if (dismissed) {
      setIsDismissed(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('pwa-install-dismissed', 'true');
  };

  const handleInstall = async () => {
    await promptInstall();
    setIsDismissed(true);
  };

  if (!isInstallable || isInstalled || isDismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40 animate-in slide-in-from-bottom-5">
      <div className="bg-grad-emerald-hero text-white rounded-2xl shadow-ns-float p-4 backdrop-blur-sm border border-white/15">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center border border-white/15">
            <Download className="w-5 h-5 text-gold" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-sm mb-1">
              Install NurSalam PWA
            </h3>
            <p className="text-xs text-[#D1E4DC] mb-3">
              Akses lebih cepat dan nyaman langsung dari layar utama perangkat Anda.
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={handleInstall}
                className="flex-1 bg-gold text-emerald-deep hover:bg-gold-bright font-display font-bold py-2 px-4 rounded-xl transition-colors text-xs"
              >
                Install Sekarang
              </button>
              <button
                onClick={handleDismiss}
                className="px-3 py-2 hover:bg-white/10 rounded-xl transition-colors"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
