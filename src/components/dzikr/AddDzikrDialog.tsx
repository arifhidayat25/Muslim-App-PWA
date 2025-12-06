import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Plus, Save } from 'lucide-react';
import { useStore } from '../../lib/store';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

export function AddDzikrDialog() {
  const [open, setOpen] = useState(false);
  const { addCustomDzikr } = useStore();
  
  const [formData, setFormData] = useState({
    title: '',
    arabic: '',
    latin: '',
    translation: '',
    targetCount: 33
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title) {
      toast.error('Judul dzikir harus diisi');
      return;
    }

    addCustomDzikr({
      id: uuidv4(),
      title: formData.title,
      arabic: formData.arabic,
      latin: formData.latin,
      translation: formData.translation,
      targetCount: Number(formData.targetCount) || 33,
      createdAt: new Date().toISOString()
    });

    toast.success('Dzikir berhasil ditambahkan');
    setOpen(false);
    setFormData({
      title: '',
      arabic: '',
      latin: '',
      translation: '',
      targetCount: 33
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
          <Plus className="size-4" />
          Tambah Dzikir
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tambah Dzikir Custom</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Judul Dzikir <span className="text-red-500">*</span></Label>
            <Input
              id="title"
              placeholder="Contoh: Istighfar"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="arabic">Teks Arab (Opsional)</Label>
            <Textarea
              id="arabic"
              placeholder="Teks arab..."
              className="font-amiri text-right text-lg"
              dir="rtl"
              value={formData.arabic}
              onChange={(e) => setFormData({ ...formData, arabic: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="latin">Latin (Opsional)</Label>
            <Textarea
              id="latin"
              placeholder="Bacaan latin..."
              value={formData.latin}
              onChange={(e) => setFormData({ ...formData, latin: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="translation">Arti (Opsional)</Label>
            <Textarea
              id="translation"
              placeholder="Terjemahan..."
              value={formData.translation}
              onChange={(e) => setFormData({ ...formData, translation: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="target">Target Jumlah</Label>
            <Input
              id="target"
              type="number"
              min="1"
              value={formData.targetCount}
              onChange={(e) => setFormData({ ...formData, targetCount: parseInt(e.target.value) })}
            />
          </div>

          <DialogFooter className="pt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline">Batal</Button>
            </DialogClose>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
              <Save className="size-4 mr-2" />
              Simpan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
