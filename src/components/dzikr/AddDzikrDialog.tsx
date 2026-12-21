import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter, DialogClose } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Plus, Save } from 'lucide-react';
import { useStore } from '../../lib/store';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

const TARGET_PRESETS = [11, 33, 99, 100] as const;

export function AddDzikrDialog() {
  const [open, setOpen] = useState(false);
  const { addCustomDzikr } = useStore();
  
  const [formData, setFormData] = useState({
    title: '',
    arabic: '',
    latin: '',
    translation: '',
    targetCount: '33'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Judul dzikir harus diisi');
      return;
    }

    const parsedTarget = Math.max(1, parseInt(formData.targetCount, 10) || 33);

    addCustomDzikr({
      id: uuidv4(),
      title: formData.title.trim(),
      arabic: formData.arabic.trim(),
      latin: formData.latin.trim(),
      translation: formData.translation.trim(),
      targetCount: parsedTarget,
      createdAt: new Date().toISOString()
    });

    toast.success('Dzikir berhasil ditambahkan');
    setOpen(false);
    setFormData({
      title: '',
      arabic: '',
      latin: '',
      translation: '',
      targetCount: '33'
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full sm:w-auto rounded-[14px] bg-primary hover:bg-primary-bright text-white font-display font-bold text-xs px-4 py-2.5 h-auto shadow-ns-soft gap-2">
          <Plus className="size-4" />
          Tambah Dzikir
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-md max-h-[90dvh] overflow-y-auto p-4 sm:p-6 rounded-[24px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10">
        <DialogHeader className="text-left pr-7">
          <DialogTitle className="font-display font-bold text-base sm:text-lg text-[#0F1B17] dark:text-white">
            Tambah Dzikir Custom
          </DialogTitle>
          <DialogDescription className="text-xs text-[#75857E] dark:text-[#8FB2A4]">
            Buat bacaan dzikir atau wirid pribadi sesuai target harian Anda.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3.5 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="title" className="text-xs font-semibold">
              Judul Dzikir <span className="text-[#D14343]">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Contoh: Istighfar Pagi"
              className="rounded-xl text-sm h-10 bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-1.5">
            <Label htmlFor="arabic" className="text-xs font-semibold">Teks Arab (Opsional)</Label>
            <Textarea
              id="arabic"
              placeholder="أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ"
              className="font-arabic text-right text-lg leading-loose rounded-xl min-h-[76px] bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10"
              dir="rtl"
              value={formData.arabic}
              onChange={(e) => setFormData({ ...formData, arabic: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="latin" className="text-xs font-semibold">Latin (Opsional)</Label>
            <Textarea
              id="latin"
              placeholder="Bacaan latin..."
              className="rounded-xl text-sm min-h-[64px] bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10"
              value={formData.latin}
              onChange={(e) => setFormData({ ...formData, latin: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="translation" className="text-xs font-semibold">Arti (Opsional)</Label>
            <Textarea
              id="translation"
              placeholder="Terjemahan..."
              className="rounded-xl text-sm min-h-[64px] bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10"
              value={formData.translation}
              onChange={(e) => setFormData({ ...formData, translation: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor="target" className="text-xs font-semibold">Target Jumlah</Label>
              <div className="flex items-center gap-1.5">
                {TARGET_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setFormData({ ...formData, targetCount: String(preset) })}
                    className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold transition-colors ${
                      formData.targetCount === String(preset)
                        ? 'bg-primary text-white'
                        : 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                    }`}
                  >
                    {preset}x
                  </button>
                ))}
              </div>
            </div>
            <Input
              id="target"
              type="number"
              min="1"
              className="rounded-xl text-sm h-10 bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10"
              value={formData.targetCount}
              onChange={(e) => setFormData({ ...formData, targetCount: e.target.value })}
            />
          </div>

          <DialogFooter className="pt-3 gap-2">
            <DialogClose asChild>
              <Button type="button" variant="outline" className="w-full sm:w-auto rounded-xl border-border-light dark:border-white/15">
                Batal
              </Button>
            </DialogClose>
            <Button type="submit" className="w-full sm:w-auto rounded-xl bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold shadow-ns-soft">
              <Save className="size-4 mr-2" />
              Simpan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
