import { motion } from 'motion/react';
import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Circle, Info, Search, SearchX, Volume2 } from 'lucide-react';
import { SHOLAT_LIST, SholatGuide } from '../data/sholat-data';
import { PageHeader } from '../components/ui/PageHeader';

const SHOLAT_TYPES = ['Fardu', 'Sunnah'];

export function PanduanSholatPage() {
  const [activeType, setActiveType] = useState('Fardu');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSholat, setActiveSholat] = useState<SholatGuide | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = activeSholat?.steps || [];
  const currentStep = steps[activeStep] || null;

  const filteredList = SHOLAT_LIST.filter((s) => {
    if (searchQuery.trim() !== '') {
      return s.title.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return s.type === activeType;
  });

  if (activeSholat) {
    const progressPct = steps.length > 0 ? ((activeStep + 1) / steps.length) * 100 : 0;

    return (
      <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
        <PageHeader
          title={activeSholat.title}
          subtitle={`${activeSholat.type} · ${activeSholat.rakaat > 0 ? `${activeSholat.rakaat} Rakaat` : 'Panduan'}`}
          onBack={() => setActiveSholat(null)}
        />

        <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-5 mt-1">
          {/* Niat Hero Card */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-grad-emerald-hero rounded-[22px] p-5 text-white shadow-ns-card"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-gold uppercase tracking-wider">
                Niat {activeSholat.title}
              </span>
              <BookOpen className="size-4 text-gold/80" />
            </div>
            <p className="font-arabic text-2xl leading-loose text-right mb-2.5">
              {activeSholat.niat.arabic}
            </p>
            <p className="text-xs font-medium text-[#D1E4DC] border-l-2 border-gold/60 pl-3 mb-2">
              {activeSholat.niat.latin}
            </p>
            <p className="text-[11.5px] text-white/80 leading-relaxed">
              Artinya: &ldquo;{activeSholat.niat.translation}&rdquo;
            </p>
          </motion.section>

          {/* Info Section */}
          {activeSholat.description && (
            <section className="bg-primary-soft/60 dark:bg-primary/15 border border-primary-tint dark:border-primary/30 rounded-[18px] p-4 flex gap-3">
              <Info className="size-4 text-primary dark:text-primary-bright shrink-0 mt-0.5" />
              <div>
                <p className="text-[10.5px] font-bold text-primary dark:text-primary-bright uppercase tracking-wider mb-1">
                  Info Sholat
                </p>
                <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                  {activeSholat.description}
                </p>
              </div>
            </section>
          )}

          {/* Step-by-Step Carousel Card (Screen 12) */}
          {steps.length > 0 && currentStep && (
            <section className="space-y-3.5">
              <div className="bg-white dark:bg-card-dark rounded-[24px] border border-border-light dark:border-white/10 shadow-ns-card p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[11px] font-bold">
                    Langkah {activeStep + 1} / {steps.length} · {currentStep.title}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-gold-soft text-gold-deep text-[10px] font-bold shrink-0">
                    {activeSholat.type}
                  </span>
                </div>

                {/* Illustration Stage */}
                <div className="relative h-48 sm:h-64 rounded-[18px] bg-surface-subtle dark:bg-white/5 border border-primary-tint dark:border-white/10 overflow-hidden flex items-center justify-center">
                  <img
                    src={currentStep.image}
                    alt={currentStep.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNFQUY2RjAiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIGZpbGw9IiMwRjhBNTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbHVzdHJhc2kgR2VyYWthbjwvdGV4dD48L3N2Zz4=';
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Audio bacaan"
                    className="absolute bottom-3 right-3 size-9 rounded-full bg-primary text-white shadow-md flex items-center justify-center"
                  >
                    <Volume2 className="size-4" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-[#E5EBE7] dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="text-center space-y-2.5 px-1">
                  <p className="font-arabic text-2xl text-emerald-deep dark:text-white leading-loose">
                    {currentStep.arabic}
                  </p>
                  <p className="text-xs font-semibold text-primary dark:text-primary-bright">
                    {currentStep.latin}
                  </p>
                  <p className="text-[11.5px] text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                    {currentStep.translation}
                  </p>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-[#ECF1EE] dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                    disabled={activeStep === 0}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#75857E] hover:text-primary disabled:opacity-40"
                  >
                    <ChevronLeft className="size-4" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary dark:text-primary-bright disabled:opacity-40"
                  >
                    Selanjutnya
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Rakaat Notes (Catatan Per Rakaat) */}
          {activeSholat.rakaatNotes && activeSholat.rakaatNotes.length > 0 && (
            <section className="bg-[#FFFDF5] dark:bg-amber-950/25 border border-gold-warm/60 rounded-[20px] p-4 space-y-2.5">
              <span className="inline-block px-3 py-1 rounded-full bg-gold-soft text-gold-deep text-[10.5px] font-bold">
                Catatan Per Rakaat
              </span>
              <div className="space-y-2">
                {activeSholat.rakaatNotes.map((note, i) => (
                  <div key={i} className="flex gap-2.5 items-start">
                    <span className="shrink-0 size-5 rounded-full bg-gold-soft text-gold-deep text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-xs text-[#0F1B17] dark:text-[#F0F5F2] leading-relaxed">{note}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Daftar Gerakan */}
          <section className="space-y-2.5 pb-4">
            <h3 className="font-display font-bold text-[15px] px-0.5">Daftar Gerakan</h3>
            <div className="space-y-2">
              {steps.map((step, index) => {
                const isPast = index < activeStep;
                const isCurrent = index === activeStep;
                return (
                  <button
                    type="button"
                    key={step.id}
                    onClick={() => setActiveStep(index)}
                    className={`w-full flex items-center gap-3 p-3 rounded-[16px] border text-left transition-all ${
                      isCurrent
                        ? 'bg-white dark:bg-card-dark border-primary shadow-ns-soft'
                        : 'bg-white/70 dark:bg-card-dark/60 border-border-light dark:border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`size-9 rounded-[11px] flex items-center justify-center font-display font-bold text-xs shrink-0 ${
                        isCurrent
                          ? 'bg-primary text-white'
                          : 'bg-surface-subtle dark:bg-white/10 text-[#75857E]'
                      }`}
                    >
                      {step.id}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-xs text-[#0F1B17] dark:text-white truncate">
                        {step.title}
                      </p>
                      <p className="text-[11px] text-[#75857E] truncate">{step.subtitle}</p>
                    </div>
                    {isPast || isCurrent ? (
                      <CheckCircle2 className="size-4 text-primary shrink-0" />
                    ) : (
                      <Circle className="size-4 text-border-light dark:text-white/20 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader title="Panduan Sholat" subtitle="Visual gerakan & bacaan langkah-demi-langkah" />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-4 mt-1">
        {/* Search */}
        <div className="flex items-center bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 h-11 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
          <Search className="size-4 text-[#75857E] shrink-0" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent px-2.5 text-[13px] outline-none placeholder:text-[#75857E] dark:text-white"
            placeholder="Cari sholat (Tahajud, Subuh, Dhuha...)"
            type="text"
          />
        </div>

        {/* Type Filter Tabs */}
        <div className="flex gap-2">
          {SHOLAT_TYPES.map((type) => (
            <button
              type="button"
              key={type}
              onClick={() => setActiveType(type)}
              className={`flex-1 py-2.5 rounded-full text-xs font-display font-bold transition-all border ${
                activeType === type
                  ? 'bg-primary text-white border-primary shadow-ns-soft'
                  : 'bg-white dark:bg-card-dark text-[#4D5E57] dark:text-[#D1E4DC] border-border-light dark:border-white/10'
              }`}
            >
              Sholat {type}
            </button>
          ))}
        </div>

        {/* List */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredList.length === 0 ? (
            <div className="md:col-span-2 text-center py-12 bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10">
              <SearchX className="size-9 text-[#75857E] mx-auto mb-2 opacity-60" />
              <p className="text-xs text-[#75857E]">Pencarian tidak ditemukan.</p>
            </div>
          ) : (
            filteredList.map((sholat) => (
              <motion.button
                type="button"
                key={sholat.id}
                onClick={() => {
                  setActiveSholat(sholat);
                  setActiveStep(0);
                }}
                className="w-full flex items-center justify-between gap-3 p-4 bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card hover:border-primary/40 active:scale-[0.99] transition-all text-left"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="size-11 rounded-[14px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright shrink-0">
                    <BookOpen className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-sm text-[#0F1B17] dark:text-white truncate">
                        {sholat.title}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold shrink-0 ${
                          sholat.type === 'Fardu'
                            ? 'bg-primary-soft text-primary dark:bg-primary/20 dark:text-primary-bright'
                            : 'bg-gold-soft text-gold-deep'
                        }`}
                      >
                        {sholat.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] mt-0.5">
                      {sholat.rakaat > 0 ? `${sholat.rakaat} Rakaat` : 'Tanpa Ruku/Sujud'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="size-4 text-[#75857E] shrink-0" />
              </motion.button>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
