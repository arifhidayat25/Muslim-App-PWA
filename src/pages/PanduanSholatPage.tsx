import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { SHOLAT_LIST, SholatGuide, SholatStep } from '../data/sholat-data';

const SHOLAT_TYPES = ['Fardu', 'Sunnah'];

export function PanduanSholatPage() {
  const navigate = useNavigate();
  const [activeType, setActiveType] = useState('Fardu');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Navigation State
  const [activeSholat, setActiveSholat] = useState<SholatGuide | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = activeSholat?.steps || [];
  const currentStep = steps[activeStep] || null;
  
  // If searching, ignore tab filter. Otherwise, filter by active tab.
  const filteredList = SHOLAT_LIST.filter(s => {
    if (searchQuery.trim() !== '') {
      return s.title.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return s.type === activeType;
  });

  // If a sholat is selected, show the guide view.
  if (activeSholat) {
    return (
      <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-24">
        {/* Header Section for Guide View */}
        <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-primary/10 px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveSholat(null)}
              className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors"
            >
              <span className="material-symbols-outlined text-primary">arrow_back</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight">{activeSholat.title}</h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {/* Featured Section: Niat Sholat */}
          <section className="px-4 mt-6 mb-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-primary to-[#008ba3] rounded-2xl p-6 text-white shadow-lg shadow-primary/20"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-80">Niat Sholat</span>
                  <h2 className="text-2xl font-bold">{activeSholat.title}</h2>
                </div>
                <span className="material-symbols-outlined text-3xl opacity-50">menu_book</span>
              </div>
              <div className="space-y-4">
                <p className="font-arabic text-3xl leading-relaxed text-right mb-2 font-normal" dir="rtl">
                  {activeSholat.niat.arabic}
                </p>
                <p className="text-sm italic opacity-90 border-l-2 border-white/30 pl-3">
                  {activeSholat.niat.latin}
                </p>
                <p className="text-xs font-medium leading-relaxed opacity-80">
                  Artinya: "{activeSholat.niat.translation}"
                </p>
              </div>
            </motion.div>
          </section>

          {/* Description / Info Section */}
          {activeSholat.description && (
            <section className="px-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-primary/5 dark:bg-primary/10 border border-primary/15 rounded-2xl p-4 flex gap-3"
              >
                <span className="material-symbols-outlined text-primary mt-0.5 shrink-0">info</span>
                <div>
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Info Sholat</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activeSholat.description}</p>
                </div>
              </motion.div>
            </section>
          )}

          {/* Step-by-Step Guide Section */}
          <section className="px-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Langkah-langkah Sholat</h3>
              <span className="text-sm font-medium text-primary">
                Langkah {activeStep + 1} dari {steps.length > 0 ? steps.length : 0}
              </span>
            </div>

            {/* Carousel Guide Card */}
            {steps.length > 0 ? (
              <div className="space-y-6">
                <motion.div 
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-primary/5 shadow-sm overflow-hidden"
                >
                  <div className="relative h-64 bg-slate-100 dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                    <img 
                      src={currentStep.image} 
                      alt={currentStep.title} 
                      className="w-full h-full object-cover opacity-80" 
                      onError={(e) => {
                         // fallback if image not found
                         (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNlMmU4ZjAiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NDc0OGIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSB0byBiZSBhZGRlZDwvdGV4dD48L3N2Zz4=';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                    <button className="absolute bottom-4 right-4 bg-primary text-white p-3 rounded-full shadow-lg">
                      <span className="material-symbols-outlined">volume_up</span>
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded">{currentStep.id}</span>
                      <h4 className="text-xl font-bold">{currentStep.title}</h4>
                    </div>
                    <div className="space-y-5">
                      <p className="font-arabic text-3xl text-right text-primary font-normal" dir="rtl">{currentStep.arabic}</p>
                      <div className="space-y-2">
                        <p className="text-sm italic text-slate-500 dark:text-slate-400">{currentStep.latin}</p>
                        <div className="h-px bg-slate-100 dark:bg-slate-700 w-full"></div>
                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          <span className="font-bold text-slate-900 dark:text-white">Artinya:</span> {currentStep.translation}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Navigation Controls */}
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                    disabled={activeStep === 0}
                    className="flex-1 py-4 px-6 rounded-xl border-2 border-primary/20 font-bold text-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                    Sebelumnya
                  </button>
                  <button 
                    onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="flex-1 py-4 px-6 rounded-xl bg-primary shadow-lg shadow-primary/20 font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Berikutnya
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
            ) : null}
          </section>

          {/* Other Steps Preview (List View) */}
          <section className="px-4 mt-10">
            <h3 className="text-lg font-bold mb-4">Daftar Gerakan</h3>
            <div className="space-y-3">
              {steps.map((step, index) => {
                const isPast = index < activeStep;
                const isCurrent = index === activeStep;
                
                return (
                  <div 
                    key={step.id} 
                    onClick={() => setActiveStep(index)}
                    className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all ${
                      isCurrent 
                        ? 'bg-white dark:bg-slate-800 border-primary/20 shadow-sm' 
                        : 'bg-white/50 dark:bg-slate-800/50 border-primary/5 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className={`size-12 rounded-lg flex items-center justify-center font-bold ${
                      isCurrent 
                        ? 'bg-primary text-white' 
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-400'
                    }`}>
                      {step.id}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm text-slate-800 dark:text-slate-100">{step.title}</p>
                      <p className="text-xs text-slate-500">{step.subtitle}</p>
                    </div>
                    <span className={`material-symbols-outlined ${
                      isPast 
                        ? 'text-primary' 
                        : isCurrent 
                          ? 'text-primary' 
                          : 'text-slate-300 dark:text-slate-600'
                    }`}>
                      {isPast ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Rakaat Notes Section */}
          {activeSholat.rakaatNotes && activeSholat.rakaatNotes.length > 0 && (
            <section className="px-4 mt-8 mb-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-amber-600 dark:text-amber-400">format_list_numbered</span>
                  <h3 className="font-bold text-amber-800 dark:text-amber-300 text-sm uppercase tracking-wider">Panduan Per Rakaat</h3>
                </div>
                <div className="space-y-3">
                  {activeSholat.rakaatNotes.map((note, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="shrink-0 size-6 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200 text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">{note}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-24">
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-primary/10 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors"
          >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight">Panduan Sholat</h1>
        </div>
        <button className="size-10 rounded-full flex items-center justify-center bg-primary/10 text-primary">
          <span className="material-symbols-outlined">info</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Search & Filters */}
        <div className="px-4 py-6 space-y-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/60">search</span>
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-none bg-white dark:bg-slate-800 shadow-sm focus:ring-2 focus:ring-primary text-sm" 
              placeholder="Cari sholat (misal: Tahajjud, Subuh)" 
              type="text" 
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {SHOLAT_TYPES.map((type) => (
              <button 
                key={type}
                onClick={() => setActiveType(type)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border ${
                  activeType === type 
                    ? 'bg-primary text-white border-primary' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-primary/10'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* List of Prayers */}
        <section className="px-4 pb-8 space-y-3">
          {filteredList.length === 0 ? (
            <div className="text-center py-10 opacity-50">
              <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
              <p className="text-sm">Pencarian tidak ditemukan.</p>
            </div>
          ) : (
            filteredList.map((sholat) => (
              <motion.button 
                key={sholat.id}
                onClick={() => {
                  setActiveSholat(sholat);
                  setActiveStep(0); // reset step when opening a new guide
                }}
                className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined">featured_play_list</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">{sholat.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {sholat.rakaat > 0 ? `${sholat.rakaat} Rakaat` : 'Tanpa Ruku/Sujud'} • {sholat.type}
                    </p>
                    {sholat.description && (
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-snug line-clamp-2">
                        {sholat.description}
                      </p>
                    )}
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
              </motion.button>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
