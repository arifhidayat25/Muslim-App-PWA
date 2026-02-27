import { motion } from 'motion/react';
import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { useDoaList } from '../hooks/useDoaList';
import { useNavigate } from 'react-router-dom';

export function DoaPage() {
  const { doaList, categories, loading, error } = useDoaList();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const navigate = useNavigate();

  const handleCopy = (text: string, title: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${title} berhasil disalin`);
  };

  const filteredDoa = useMemo(() => {
    return doaList
      .filter((doa) => selectedCategory === 'Semua' || doa.category === selectedCategory)
      .filter(
        (doa) =>
          doa.title.toLowerCase().includes(search.toLowerCase()) ||
          doa.translation.toLowerCase().includes(search.toLowerCase())
      );
  }, [doaList, selectedCategory, search]);

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center font-display">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
          <p className="text-sm font-medium">Memuat doa...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center gap-3 px-6 font-display">
        <span className="material-symbols-outlined text-red-400 text-4xl">error</span>
        <p className="text-center text-slate-600 dark:text-slate-400 text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light dark:bg-background-dark/95 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 shadow-sm"
            >
              <span className="material-symbols-outlined text-slate-700 dark:text-slate-200">arrow_back</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight">Kumpulan Doa</h1>
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 shadow-sm text-primary">
            <span className="material-symbols-outlined">bookmark</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-primary">search</span>
          </div>
          <input
            className="block w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 shadow-sm placeholder:text-slate-400 outline-none"
            placeholder="Cari doa harian, sholat, atau haji..."
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 px-4 pb-24">
        <div className="flex flex-col gap-4">
          {filteredDoa.length === 0 ? (
            <div className="py-12 text-center">
              <span className="material-symbols-outlined text-slate-300 text-5xl mb-3 block">search_off</span>
              <p className="text-slate-500 font-medium">Doa tidak ditemukan</p>
            </div>
          ) : (
            filteredDoa.map((doa, index) => (
              <motion.div
                key={doa.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.04, 0.4) }}
                className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-50 dark:border-slate-700"
              >
                {/* Doa Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary">front_hand</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 dark:text-white">{doa.title}</h3>
                    <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">{doa.category}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(`${doa.title}\n\n${doa.arabic}\n\n${doa.translation}`, doa.title)}
                    className="text-slate-400 hover:text-primary transition-colors p-1"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                  </button>
                </div>

                {/* Arabic */}
                <div className="p-4 bg-primary/5 dark:bg-primary/10 rounded-lg mb-3">
                  <p className="text-right leading-loose text-2xl text-slate-900 dark:text-slate-100" dir="rtl">
                    {doa.arabic}
                  </p>
                </div>

                {/* Latin */}
                <p className="text-sm italic text-slate-500 dark:text-slate-400 mb-2">{doa.latin}</p>

                {/* Translation */}
                <p className="text-sm text-slate-700 dark:text-slate-300">{doa.translation}</p>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}