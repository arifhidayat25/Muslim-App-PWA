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
        <div className="fixed bottom-4 right-4 z-50">
            <Card className="p-4 shadow-lg bg-background border">
                <div className="flex items-center gap-4">
                    <div>
                        <p className="font-semibold">Aplikasi Siap Digunakan Offline</p>
                        <p className="text-sm text-muted-foreground">Konten telah disimpan untuk penggunaan tanpa internet.</p>
                    </div>
                    <Button onClick={() => close()} size="sm">Tutup</Button>
                </div>
            </Card>
      </div>
    )
  }

  if (needRefresh) {
    return (
        <div className="fixed bottom-4 right-4 z-50">
            <Card className="p-4 shadow-lg bg-background border">
                <div className="flex items-center gap-4">
                    <div>
                        <p className="font-semibold">Pembaruan Tersedia</p>
                        <p className="text-sm text-muted-foreground">Muat ulang untuk mendapatkan versi terbaru.</p>
                    </div>
                    <Button onClick={() => updateServiceWorker(true)} size="sm">Muat Ulang</Button>
                </div>
            </Card>
        </div>
    )
  }

  return null
}

export default ReloadPrompt