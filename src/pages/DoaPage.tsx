import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Search, Copy, Loader2 } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { useDoaList } from '../hooks/useDoaList';

export function DoaPage() {
  const { doaList, categories, loading, error } = useDoaList();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const handleCopy = (text: string, title: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${title} berhasil disalin`);
  };
  
  const filteredDoa = useMemo(() => {
    return doaList
      .filter(doa => 
        selectedCategory === 'Semua' || doa.category === selectedCategory
      )
      .filter(doa =>
        doa.title.toLowerCase().includes(search.toLowerCase()) ||
        doa.translation.toLowerCase().includes(search.toLowerCase())
      );
  }, [doaList, selectedCategory, search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="size-8 animate-spin text-rose-600" />
      </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="p-6 text-center">
                <h3 className="mb-2 text-destructive">Gagal Memuat Doa</h3>
                <p className="text-muted-foreground">{error}</p>
            </Card>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white dark:from-rose-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-600 to-pink-600 dark:from-rose-700 dark:to-pink-700 text-white px-6 pt-12 pb-8">
        <h1 className="mb-2">Doa Harian</h1>
        <p className="opacity-90">Kumpulan doa dari Al-Qur'an dan Hadits</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Search */}
        <Card className="p-4 shadow-lg mb-4 sticky top-4 z-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari doa (misal: tidur, makan)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              className="cursor-pointer whitespace-nowrap text-sm px-3 py-1"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Doa List */}
        <div className="space-y-4 pb-6">
          {filteredDoa.length > 0 ? (
            filteredDoa.map((doa, index) => (
              <motion.div
                key={doa.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-rose-600 dark:text-rose-400">{doa.title}</h3>
                    <Badge variant="secondary">{doa.category}</Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-rose-50 dark:bg-rose-950/30 rounded-lg">
                      <p className="text-rose-800 dark:text-rose-200 text-right leading-loose text-2xl">
                        {doa.arabic}
                      </p>
                    </div>
                    <p className="text-muted-foreground italic text-sm">{doa.latin}</p>
                    <p className="text-foreground text-sm">{doa.translation}</p>

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleCopy(`${doa.title}\n\n${doa.arabic}\n\n${doa.translation}`, doa.title)}
                      >
                        <Copy className="size-4 mr-2" />
                        Salin
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Doa tidak ditemukan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}