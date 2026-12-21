import { useRegisterSW } from 'virtual:pwa-register/react'
import { Button } from './ui/button'
import { Card } from './ui/card'

function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('Service Worker registered:', r)
    },
    onRegisterError(error) {
      console.log('Service Worker registration error:', error)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (offlineReady) {
    return (
      <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40">
        <Card className="p-4 shadow-ns-float bg-white dark:bg-card-dark border border-border-light dark:border-white/10 rounded-2xl">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-sm">Aplikasi Siap Digunakan Offline</p>
              <p className="text-xs text-[#75857E] dark:text-[#8FB2A4]">Konten telah disimpan untuk penggunaan tanpa internet.</p>
            </div>
            <Button onClick={() => close()} size="sm" className="w-full sm:w-auto shrink-0 rounded-xl">Tutup</Button>
          </div>
        </Card>
      </div>
    )
  }

  if (needRefresh) {
    return (
      <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40">
        <Card className="p-4 shadow-ns-float bg-white dark:bg-card-dark border border-border-light dark:border-white/10 rounded-2xl">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-sm">Pembaruan Tersedia</p>
              <p className="text-xs text-[#75857E] dark:text-[#8FB2A4]">Muat ulang untuk mendapatkan versi terbaru.</p>
            </div>
            <Button onClick={() => updateServiceWorker(true)} size="sm" className="w-full sm:w-auto shrink-0 rounded-xl bg-gold hover:bg-gold-bright text-emerald-deep font-bold">Muat Ulang</Button>
          </div>
        </Card>
      </div>
    )
  }

  return null
}

export default ReloadPrompt