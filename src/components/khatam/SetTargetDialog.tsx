import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Target, Calendar, Zap, Moon } from 'lucide-react';
import { useStore } from '@/lib/store';
import { createKhatamTarget, calculateDailyTarget, calculateTargetDate } from '@/lib/khatam-calculator';
import { toast } from 'sonner';
import type { KhatamTarget } from '@/lib/khatam-calculator';

interface SetTargetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SetTargetDialog({ open, onOpenChange }: SetTargetDialogProps) {
  const setKhatamTarget = useStore((state) => state.setKhatamTarget);
  const [selectedType, setSelectedType] = useState<KhatamTarget['type'] | null>(null);
  const [customDays, setCustomDays] = useState('30');

  const presets = [
    {
      type: '1month' as const,
      icon: Zap,
      title: '1 Bulan',
      description: '30 hari',
      dailyTarget: calculateDailyTarget('1month'),
      color: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
    },
    {
      type: '3month' as const,
      icon: Calendar,
      title: '3 Bulan',
      description: '90 hari',
      dailyTarget: calculateDailyTarget('3month'),
      color: 'bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      type: 'ramadhan' as const,
      icon: Moon,
      title: 'Ramadhan',
      description: '30 hari',
      dailyTarget: calculateDailyTarget('ramadhan'),
      color: 'bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800'
    },
  ];

  const handleSetTarget = () => {
    if (!selectedType) {
      toast.error('Pilih target terlebih dahulu');
      return;
    }

    const days = selectedType === 'custom' ? parseInt(customDays) : undefined;
    
    if (selectedType === 'custom' && (!days || days < 1)) {
      toast.error('Masukkan jumlah hari yang valid');
      return;
    }

    const targetData = createKhatamTarget(selectedType, days);
    
    const target: KhatamTarget = {
      ...targetData,
      id: `khatam-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setKhatamTarget(target);
    toast.success(`Target khatam ${selectedType === 'custom' ? `${days} hari` : presets.find(p => p.type === selectedType)?.title} berhasil dibuat!`);
    onOpenChange(false);
    setSelectedType(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-md max-h-[90dvh] overflow-y-auto p-4 sm:p-6 rounded-[24px] bg-white dark:bg-card-dark border-border-light dark:border-white/10">
        <DialogHeader className="text-left pr-7">
          <DialogTitle className="flex items-center gap-2 font-display text-base sm:text-lg">
            <Target className="size-5 text-primary dark:text-primary-bright shrink-0" />
            Atur Target Khatam
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-muted-foreground text-sm">
            Pilih target waktu untuk menyelesaikan Al-Quran 30 juz (6,236 ayat)
          </p>

          {/* Preset Options */}
          <div className="space-y-3">
            {presets.map((preset) => {
              const Icon = preset.icon;
              const isSelected = selectedType === preset.type;
              
              return (
                <button
                  key={preset.type}
                  onClick={() => setSelectedType(preset.type)}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? preset.color + ' shadow-md'
                      : 'bg-card border-border hover:border-purple-200 dark:hover:border-purple-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className={`size-10 sm:size-12 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-white/50 dark:bg-black/20' : 'bg-muted'
                    }`}>
                      <Icon className="size-5 sm:size-6" />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <h4 className="font-semibold text-sm sm:text-base">{preset.title}</h4>
                      <p className="text-xs sm:text-sm opacity-80">{preset.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xl sm:text-2xl font-bold">{preset.dailyTarget}</div>
                      <div className="text-[11px] sm:text-xs opacity-80">ayat/hari</div>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Custom Option */}
            <button
              onClick={() => setSelectedType('custom')}
              className={`w-full p-4 rounded-lg border-2 transition-all ${
                selectedType === 'custom'
                  ? 'bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800 shadow-md'
                  : 'bg-card border-border hover:border-purple-200 dark:hover:border-purple-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`size-12 rounded-full flex items-center justify-center ${
                  selectedType === 'custom' ? 'bg-white/50 dark:bg-black/20' : 'bg-muted'
                }`}>
                  <Calendar className="size-6" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-semibold">Custom</h4>
                  <p className="text-sm opacity-80">Tentukan sendiri</p>
                </div>
              </div>
            </button>

            {/* Custom Days Input */}
            {selectedType === 'custom' && (
              <div className="pl-0 sm:pl-4 space-y-2">
                <Label htmlFor="customDays">Jumlah Hari</Label>
                <Input
                  id="customDays"
                  type="number"
                  min="1"
                  value={customDays}
                  onChange={(e) => setCustomDays(e.target.value)}
                  placeholder="Masukkan jumlah hari"
                />
                {customDays && parseInt(customDays) > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Target: <span className="font-semibold">{calculateDailyTarget('custom', parseInt(customDays))}</span> ayat/hari
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row gap-2 pt-3">
            <Button
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setSelectedType(null);
              }}
              className="w-full sm:flex-1 rounded-xl"
            >
              Batal
            </Button>
            <Button
              onClick={handleSetTarget}
              disabled={!selectedType}
              className="w-full sm:flex-1 bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold rounded-xl"
            >
              <Target className="size-4 mr-2" />
              Mulai Target
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
