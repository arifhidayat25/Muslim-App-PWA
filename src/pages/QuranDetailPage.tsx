import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Headphones,
  Loader2,
  Minus,
  Pause,
  Plus,
  Share2,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { useSurahDetail } from '../hooks/useSurahDetail';
import { AudioPlayer } from '../components/AudioPlayer';
import { QuranService, Reciter, Verse } from '../lib/quran-service';
import { QuranShareModal } from '../components/QuranShareModal';
import { PageHeader } from '../components/ui/PageHeader';

export function QuranDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const surahNumber = parseInt(id || '1');

  const {
    setLastReadSurah,
    addBookmark,
    removeBookmark,
    bookmarks,
    updateKhatamProgress,
    khatamTarget,
    addReadSession,
  } = useStore();
  const { surahDetail, loading, error } = useSurahDetail(surahNumber);

  const [selectedReciterId, setSelectedReciterId] = useState('05');
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const [currentAudioUrl, setCurrentAudioUrl] = useState<string | null>(null);
  const [currentPlayingVerse, setCurrentPlayingVerse] = useState<number | null>(null);
  const [audioMode, setAudioMode] = useState<'full' | 'verse'>('full');
  const [showArabic, setShowArabic] = useState(true);
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [arabicFontSize, setArabicFontSize] = useState(24);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isTestMode, setIsTestMode] = useState(false);
  const [testDifficulty, setTestDifficulty] = useState<'easy' | 'hard'>('easy');
  const [revealedWords, setRevealedWords] = useState<Set<string>>(new Set());
  const [revealAllTest, setRevealAllTest] = useState(false);
  const [shareTarget, setShareTarget] = useState<Verse | null>(null);

  useEffect(() => {
    setRevealedWords(new Set());
    setRevealAllTest(false);
  }, [testDifficulty, isTestMode, id]);

  useEffect(() => {
    if (surahDetail) {
      setLastReadSurah(surahDetail.number);
      if (khatamTarget?.isActive) {
        updateKhatamProgress(surahDetail.number, 1);
      }
    }
    setReciters(QuranService.getRecitations());

    const startTime = new Date();

    return () => {
      if (surahDetail) {
        const endTime = new Date();
        const durationSeconds = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);

        if (durationSeconds > 10) {
          addReadSession({
            id: crypto.randomUUID(),
            date: startTime.toISOString(),
            surahNumber: surahDetail.number,
            surahName: surahDetail.name,
            ayahsRead: [],
            totalAyahs: surahDetail.ayahs,
            duration: durationSeconds,
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
          });
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surahDetail]);

  useEffect(() => {
    if (surahDetail && window.location.hash) {
      const hash = window.location.hash.substring(1);
      if (hash.startsWith('ayah-')) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('ring-2', 'ring-primary', 'ring-offset-2');
            setTimeout(() => {
              el.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
            }, 2000);
          }
        }, 500);
      }
    }
  }, [surahDetail]);

  useEffect(() => {
    if (!surahDetail) return;
    if (audioMode === 'full') {
      setCurrentAudioUrl(surahDetail.audioFull?.[selectedReciterId] || null);
      setCurrentPlayingVerse(null);
    } else {
      setCurrentAudioUrl(null);
      setCurrentPlayingVerse(null);
    }
  }, [audioMode, selectedReciterId, surahDetail]);

  const handlePlayVerse = (verseNumber: number) => {
    setAudioMode('verse');
    if (currentPlayingVerse === verseNumber) {
      setCurrentPlayingVerse(null);
      setCurrentAudioUrl(null);
      return;
    }
    const verse = surahDetail?.verses.find((v) => v.number === verseNumber);
    const audioUrl = verse?.audio?.[selectedReciterId];
    if (audioUrl) {
      setCurrentPlayingVerse(verseNumber);
      setCurrentAudioUrl(audioUrl);
    } else {
      toast.error(`Audio tidak tersedia untuk ayat ${verseNumber}`);
    }
  };

  const handleModeChange = (mode: 'full' | 'verse') => {
    setAudioMode(mode);
    setCurrentPlayingVerse(null);
    setCurrentAudioUrl(null);
  };

  const isVerseBookmarked = (n: number) =>
    bookmarks.some((b) => b.id === `surah-${surahNumber}-ayah-${n}`);

  const handleBookmarkVerse = (verseNumber: number) => {
    if (!surahDetail) return;
    const bookmarkId = `surah-${surahNumber}-ayah-${verseNumber}`;

    if (isVerseBookmarked(verseNumber)) {
      removeBookmark(bookmarkId);
      toast.success('Bookmark dihapus');
    } else {
      addBookmark({
        id: bookmarkId,
        type: 'ayah',
        surahNumber,
        ayahNumber: verseNumber,
        title: `QS. ${surahDetail.name}: ${verseNumber}`,
        date: new Date().toISOString(),
      });
      toast.success(`Bookmark: QS. ${surahDetail.name}: ${verseNumber}`);
    }
  };

  const handleCopyVerse = (verse: Verse) => {
    if (!surahDetail) return;
    const text = [
      verse.arabic,
      verse.translation ? `"${verse.translation}"` : '',
      `— QS. ${surahDetail.name} [${surahNumber}:${verse.number}]`,
    ]
      .filter(Boolean)
      .join('\n\n');
    navigator.clipboard.writeText(text);
    toast.success('Ayat disalin!');
  };

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[#75857E]">
          <Loader2 className="size-8 text-primary animate-spin" />
          <p className="text-sm font-medium">Memuat surah...</p>
        </div>
      </div>
    );
  }

  if (error || !surahDetail) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center gap-3 px-6">
        <span className="material-symbols-outlined text-[#D14343] text-4xl">error</span>
        <p className="text-[#4D5E57] dark:text-[#8FB2A4] text-sm text-center">
          {error || 'Data tidak ditemukan'}
        </p>
        <button
          onClick={() => navigate('/quran')}
          className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold"
        >
          Kembali ke Daftar Surah
        </button>
      </div>
    );
  }

  const toggleChips = [
    { label: 'Arab', active: showArabic, toggle: () => setShowArabic((v) => !v) },
    { label: 'Latin', active: showLatin, toggle: () => setShowLatin((v) => !v) },
    { label: 'Terjemah', active: showTranslation, toggle: () => setShowTranslation((v) => !v) },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader
        title={surahDetail.name}
        subtitle={`${surahDetail.revelation} · ${surahDetail.ayahs} Ayat`}
        onBack={() => navigate('/quran')}
        rightElement={
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Pengaturan Tampilan & Qari"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright hover:bg-primary-soft/50 transition-colors"
          >
            <SlidersHorizontal className="size-[17px]" />
          </button>
        }
      />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-4 mt-1">
        {/* Surah Hero Banner */}
        <section className="relative overflow-hidden rounded-[22px] bg-grad-emerald-hero text-white p-5 shadow-ns-card">
          <div className="absolute -right-8 -top-8 size-32 rounded-full bg-gold/10 pointer-events-none" />
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#D1E4DC]">
                Surah ke-{surahDetail.number} · {surahDetail.revelation}
              </p>
              <h2 className="font-display font-bold text-xl mt-1 truncate">
                QS. {surahDetail.name}
              </h2>
              <p className="text-xs font-medium text-gold mt-0.5">
                {surahDetail.translation} · {surahDetail.ayahs} Ayat
              </p>
            </div>
            {surahDetail.arabicName && (
              <p className="font-arabic text-2xl sm:text-3xl text-white shrink-0">
                {surahDetail.arabicName}
              </p>
            )}
          </div>
        </section>

        {/* Display Toggle Chips & Hafalan Mode */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] pb-0.5">
            {toggleChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.toggle}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all border ${
                  chip.active
                    ? 'bg-primary text-white border-primary shadow-ns-soft'
                    : 'bg-white dark:bg-card-dark text-[#4D5E57] dark:text-[#8FB2A4] border-border-light dark:border-white/10'
                }`}
              >
                {chip.label}
                {chip.active && <Check className="size-3" strokeWidth={2.75} />}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setIsTestMode((v) => !v)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all border ${
                isTestMode
                  ? 'bg-gold text-emerald-deep border-gold shadow-ns-soft'
                  : 'bg-gold-soft dark:bg-amber-900/25 text-gold-deep dark:text-gold border-transparent'
              }`}
            >
              {isTestMode ? 'Hafalan Aktif' : 'Hafalan'}
            </button>
          </div>

          {isTestMode && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-gold-soft/70 dark:bg-amber-900/20 border border-gold/30 rounded-2xl px-3.5 py-2.5">
              <span className="text-[11px] font-medium text-gold-deep dark:text-gold">
                Ketuk kotak tertutup untuk menguji hafalan
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (revealAllTest) {
                      setRevealAllTest(false);
                      setRevealedWords(new Set());
                    } else {
                      setRevealAllTest(true);
                    }
                  }}
                  className="px-2.5 py-1 rounded-full bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[10.5px] font-bold"
                >
                  {revealAllTest ? 'Sembunyikan' : 'Ungkap Semua'}
                </button>
                <div className="flex bg-white/80 dark:bg-card-dark rounded-full p-0.5 border border-border-light dark:border-white/10">
                  {(['easy', 'hard'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setTestDifficulty(d)}
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold transition-all ${
                        testDifficulty === d
                          ? 'bg-primary text-white'
                          : 'text-[#75857E] dark:text-[#8FB2A4]'
                      }`}
                    >
                      {d === 'easy' ? 'Mudah' : 'Sulit'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Inline Font Size Bar */}
          <div className="flex items-center gap-3 bg-white dark:bg-card-dark rounded-[13px] border border-border-light dark:border-white/10 px-3.5 py-2 shadow-ns-soft">
            <span className="text-[11.5px] font-semibold text-[#4D5E57] dark:text-[#8FB2A4] shrink-0">
              Ukuran Arab
            </span>
            <input
              type="range"
              min="16"
              max="44"
              step="2"
              value={arabicFontSize}
              onChange={(e) => setArabicFontSize(Number(e.target.value))}
              aria-label="Ukuran Teks Arab"
              className="flex-1 accent-primary h-1.5 bg-border-light dark:bg-white/15 rounded-lg cursor-pointer"
            />
            <span className="text-[11px] font-bold text-primary dark:text-primary-bright shrink-0 w-10 text-right">
              {arabicFontSize} pt
            </span>
          </div>
        </section>

        {/* Audio Qari & Player Card */}
        <section className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-soft p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-primary dark:text-primary-bright flex items-center gap-1.5">
              <Headphones className="size-4" />
              Audio Murattal
            </span>
            <select
              value={selectedReciterId}
              onChange={(e) => setSelectedReciterId(e.target.value)}
              aria-label="Pilih Qari"
              className="bg-surface-subtle dark:bg-white/5 border border-border-light dark:border-white/10 rounded-xl px-2.5 py-1.5 text-xs font-medium max-w-[160px] sm:max-w-[240px] outline-none focus:ring-2 focus:ring-primary/30"
            >
              {reciters.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 bg-surface-subtle dark:bg-white/5 p-1 rounded-xl">
            {(['full', 'verse'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleModeChange(mode)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  audioMode === mode
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-[#75857E] dark:text-[#8FB2A4]'
                }`}
              >
                {mode === 'full' ? 'Full Surah' : 'Per Ayat'}
              </button>
            ))}
          </div>

          {currentAudioUrl && (
            <AudioPlayer
              key={currentAudioUrl}
              audioUrl={currentAudioUrl}
              title={
                audioMode === 'full'
                  ? `${surahDetail.name} · Full Surah`
                  : `QS. ${surahDetail.name} · Ayat ${currentPlayingVerse}`
              }
            />
          )}
        </section>

        {/* Bismillah */}
        {surahNumber !== 1 && surahNumber !== 9 && (
          <div className="bg-white dark:bg-card-dark rounded-[20px] border border-primary-tint dark:border-white/10 py-4 px-5 text-center shadow-ns-soft">
            <p className="font-arabic text-2xl text-emerald-deep dark:text-white leading-loose">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </div>
        )}

        {/* Verses */}
        <section className="space-y-3.5">
          {surahDetail.verses.map((verse, i) => {
            const isPlayingThis = currentPlayingVerse === verse.number;
            const bookmarked = isVerseBookmarked(verse.number);

            return (
              <motion.article
                key={verse.number}
                id={`ayah-${verse.number}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.025, 0.4) }}
                className={`bg-white dark:bg-card-dark rounded-[20px] border shadow-ns-card overflow-hidden transition-all ${
                  isPlayingThis
                    ? 'border-primary ring-1 ring-primary/25'
                    : 'border-border-light dark:border-white/10'
                }`}
              >
                {/* Verse Header */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-3 ${
                    isPlayingThis
                      ? 'bg-primary-soft/60 dark:bg-primary/15'
                      : 'border-b border-[#ECF1EE] dark:border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="size-8 rounded-[10px] bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {verse.number}
                    </span>
                    {isPlayingThis && (
                      <span className="px-2 py-0.5 rounded-full bg-gold-soft text-gold-deep text-[9.5px] sm:text-[10px] font-bold truncate">
                        Diputar
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleBookmarkVerse(verse.number)}
                      aria-label="Bookmark Ayat"
                      className={`size-7 sm:size-8 rounded-full flex items-center justify-center transition-colors ${
                        bookmarked
                          ? 'text-primary dark:text-primary-bright'
                          : 'text-[#75857E] hover:text-primary'
                      }`}
                    >
                      <Bookmark className="size-4" fill={bookmarked ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyVerse(verse)}
                      aria-label="Salin Ayat"
                      className="size-7 sm:size-8 rounded-full flex items-center justify-center text-[#75857E] hover:text-primary transition-colors"
                    >
                      <Copy className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShareTarget(verse)}
                      aria-label="Bagikan Ayat"
                      className="size-7 sm:size-8 rounded-full flex items-center justify-center text-[#75857E] hover:text-primary transition-colors"
                    >
                      <Share2 className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePlayVerse(verse.number)}
                      disabled={!verse.audio[selectedReciterId]}
                      aria-label={isPlayingThis ? 'Jeda Audio Ayat' : 'Putar Audio Ayat'}
                      className={`size-7 sm:size-8 rounded-full flex items-center justify-center transition-colors ${
                        isPlayingThis
                          ? 'bg-primary text-white'
                          : 'text-[#75857E] hover:text-primary disabled:opacity-30'
                      }`}
                    >
                      {isPlayingThis ? <Pause className="size-4" /> : <Volume2 className="size-4" />}
                    </button>
                  </div>
                </div>

                {/* Verse Content */}
                <div className="px-4 py-4 break-words">
                  {(showArabic || isTestMode) && (
                    <div
                      className="font-arabic text-right leading-[2.35] mb-4 text-emerald-deep dark:text-white transition-all"
                      style={{ fontSize: `${arabicFontSize}px` }}
                    >
                      {isTestMode ? (
                        <TestModeText
                          text={verse.arabic}
                          verseKey={`${surahNumber}-${verse.number}`}
                          difficulty={testDifficulty}
                          revealedWords={revealedWords}
                          revealAll={revealAllTest}
                          onReveal={(key) => {
                            const nr = new Set(revealedWords);
                            nr.add(key);
                            setRevealedWords(nr);
                          }}
                        />
                      ) : (
                        verse.arabic
                      )}
                    </div>
                  )}

                  {showLatin && !isTestMode && (
                    <p className="text-xs font-semibold text-primary dark:text-primary-bright mb-2">
                      {verse.latin}
                    </p>
                  )}

                  {showTranslation && !isTestMode && (
                    <p className="text-[13px] text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                      {verse.translation}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </section>
      </main>

      {shareTarget && surahDetail && (
        <QuranShareModal
          verse={shareTarget}
          surahName={surahDetail.name}
          surahNumber={surahNumber}
          open={!!shareTarget}
          onClose={() => setShareTarget(null)}
        />
      )}

      {/* Settings Drawer */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-card-dark rounded-b-3xl shadow-2xl p-5 max-w-lg md:max-w-2xl mx-auto max-h-[90dvh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-lg">Tampilan Bacaan</h2>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="size-8 flex items-center justify-center rounded-full bg-surface-subtle dark:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                {[
                  { label: 'Teks Arab', state: showArabic, set: setShowArabic },
                  { label: 'Teks Latin', state: showLatin, set: setShowLatin },
                  { label: 'Terjemahan', state: showTranslation, set: setShowTranslation },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="font-semibold text-sm">{item.label}</span>
                    <button
                      type="button"
                      onClick={() => item.set(!item.state)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        item.state ? 'bg-primary' : 'bg-border-light dark:bg-white/15'
                      }`}
                    >
                      <motion.div
                        className="absolute top-1 bottom-1 w-4 bg-white rounded-full shadow-sm"
                        animate={{ left: item.state ? 'calc(100% - 20px)' : '4px' }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mb-2">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-sm">Ukuran Teks Arab</span>
                  <span className="text-xs font-bold text-primary bg-primary-soft dark:bg-primary/20 px-2.5 py-1 rounded-lg">
                    {arabicFontSize} pt
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setArabicFontSize((v) => Math.max(16, v - 2))}
                    className="size-8 rounded-full bg-surface-subtle dark:bg-white/10 flex items-center justify-center"
                  >
                    <Minus className="size-4" />
                  </button>
                  <input
                    type="range"
                    min="16"
                    max="48"
                    step="2"
                    value={arabicFontSize}
                    onChange={(e) => setArabicFontSize(Number(e.target.value))}
                    className="flex-1 accent-primary h-1.5 bg-border-light dark:bg-white/15 rounded-lg cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setArabicFontSize((v) => Math.min(48, v + 2))}
                    className="size-8 rounded-full bg-surface-subtle dark:bg-white/10 flex items-center justify-center"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper Component for Hafalan Test Mode
function TestModeText({
  text,
  verseKey,
  difficulty,
  revealedWords,
  revealAll,
  onReveal,
}: {
  text: string;
  verseKey: string;
  difficulty: 'easy' | 'hard';
  revealedWords: Set<string>;
  revealAll: boolean;
  onReveal: (key: string) => void;
}) {
  const words = text.split(' ');
  return (
    <div className="flex flex-wrap gap-2 justify-end" dir="rtl">
      {words.map((word, index) => {
        const wordKey = `${verseKey}-${index}`;
        const hash = word.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + index;
        const shouldHide = difficulty === 'easy' ? hash % 3 === 0 : hash % 3 !== 0;
        const isRevealed = revealAll || revealedWords.has(wordKey);

        if (!shouldHide || isRevealed) {
          return (
            <span
              key={index}
              className={`px-2 py-0.5 rounded-[10px] ${
                isRevealed
                  ? 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright border border-primary-tint dark:border-primary/40'
                  : ''
              }`}
            >
              {word}
            </span>
          );
        }
        return (
          <button
            type="button"
            key={index}
            onClick={() => onReveal(wordKey)}
            className="cursor-pointer select-none bg-primary-soft dark:bg-primary/15 border border-primary/50 text-primary dark:text-primary-bright rounded-[10px] px-3 py-0.5 min-w-[56px] text-sm font-sans font-bold tracking-widest hover:bg-primary/20 transition-colors"
            title="Ketuk untuk mengungkap kata"
          >
            • • •
          </button>
        );
      })}
    </div>
  );
}
