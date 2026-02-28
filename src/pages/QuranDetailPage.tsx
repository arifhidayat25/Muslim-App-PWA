import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { useSurahDetail } from '../hooks/useSurahDetail';
import { AudioPlayer } from '../components/AudioPlayer';
import { QuranService, Reciter, Verse } from '../lib/quran-service';
import { QuranShareModal } from '../components/QuranShareModal';

export function QuranDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const surahNumber = parseInt(id || '1');

  const { setLastReadSurah, addBookmark, removeBookmark, bookmarks, updateKhatamProgress, khatamTarget, addReadSession } = useStore();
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
  const [shareTarget, setShareTarget] = useState<Verse | null>(null);

  useEffect(() => {
    setRevealedWords(new Set());
  }, [testDifficulty, isTestMode, id]);

  useEffect(() => {
    if (surahDetail) {
      setLastReadSurah(surahDetail.number);
      if (khatamTarget?.isActive) {
        updateKhatamProgress(surahDetail.number, 1);
      }
    }
    setReciters(QuranService.getRecitations());
    
    // Track reading session
    const startTime = new Date();
    
    return () => {
      if (surahDetail) {
        const endTime = new Date();
        const durationSeconds = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);
        
        // Only save session if they stayed on the page for more than 10 seconds
        if (durationSeconds > 10) {
          addReadSession({
            id: crypto.randomUUID(),
            date: startTime.toISOString(),
            surahNumber: surahDetail.number,
            surahName: surahDetail.name,
            ayahsRead: [], // We don't track specific ayahs currently, just the surah visit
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

  // Handle hash scrolling for bookmarks
  useEffect(() => {
    if (surahDetail && window.location.hash) {
      const hash = window.location.hash.substring(1); // remove #
      if (hash.startsWith('ayah-')) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Add a brief highlight effect
            el.classList.add('ring-2', 'ring-primary', 'ring-offset-2');
            setTimeout(() => {
              el.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
            }, 2000);
          }
        }, 500); // Give motion animations a moment to render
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
      `— QS. ${surahDetail.name} [${surahNumber}:${verse.number}]`
    ].filter(Boolean).join('\n\n');
    navigator.clipboard.writeText(text);
    toast.success('Ayat disalin!');
  };

  // ---- Loading / Error ----
  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center font-display">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
          <p className="text-sm font-medium">Memuat surah...</p>
        </div>
      </div>
    );
  }

  if (error || !surahDetail) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center gap-3 px-6 font-display">
        <span className="material-symbols-outlined text-red-400 text-4xl">error</span>
        <p className="text-slate-600 dark:text-slate-400 text-sm text-center">{error || 'Data tidak ditemukan'}</p>
        <button onClick={() => navigate('/quran')} className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold">
          Kembali ke Daftar Surah
        </button>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-24 font-display">
      {/* ---- Sticky Header ---- */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-primary/10 shadow-sm">
        {/* Top row: back, title, actions */}
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => navigate('/quran')}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-primary/10 transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-200">arrow_back</span>
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold tracking-tight truncate">{surahDetail.name}</h1>
              <span className="text-xs font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full shrink-0">
                {surahDetail.number}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {surahDetail.translation} • {surahDetail.ayahs} Ayat • {surahDetail.revelation}
            </p>
          </div>
          <button
            onClick={() => setSettingsOpen(true)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-primary/10 transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">tune</span>
          </button>
        </div>

        {/* View toggles */}
        <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto [scrollbar-width:none]">
          {/* Test mode */}
          <button
            onClick={() => setIsTestMode(!isTestMode)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
              isTestMode ? 'bg-amber-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <span className="material-symbols-outlined text-xs">edit_note</span>
            {isTestMode ? 'Exit Test' : 'Test'}
          </button>

          {isTestMode && (
            <div className="flex bg-slate-100 dark:bg-slate-800 rounded-full p-0.5 shrink-0">
              {(['easy', 'hard'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setTestDifficulty(d)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    testDifficulty === d ? 'bg-white dark:bg-slate-900 text-primary shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {d === 'easy' ? 'Mudah' : 'Sulit'}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ---- Audio Card ---- */}
      <div className="mx-4 mt-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 mb-2">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-bold text-primary flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">queue_music</span>
            Qari
          </h4>
          <select
            value={selectedReciterId}
            onChange={(e) => setSelectedReciterId(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 text-xs font-medium w-36 outline-none focus:ring-2 focus:ring-primary/50"
          >
            {reciters.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        {/* Audio mode tabs */}
        <div className="flex gap-2 mb-3">
          {(['full', 'verse'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => handleModeChange(mode)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                audioMode === mode
                  ? 'bg-primary text-white shadow-sm shadow-primary/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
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
                ? `Surah ${surahDetail.name}`
                : `QS. ${surahDetail.name}: ${currentPlayingVerse}`
            }
          />
        )}
      </div>

      {/* ---- Bismillah ---- */}
      {surahNumber !== 1 && surahNumber !== 9 && (
        <div className="mx-4 my-4 bg-white dark:bg-slate-900 rounded-2xl border border-primary/10 p-5 text-center">
          <p
            className="text-2xl text-slate-800 dark:text-slate-100 leading-loose"
            style={{ fontFamily: 'Amiri, serif' }}
            dir="rtl"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      )}

      {/* ---- Verses ---- */}
      <div className="px-4 pb-4 space-y-4">
        {surahDetail.verses.map((verse, i) => (
          <motion.div
            key={verse.number}
            id={`ayah-${verse.number}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.5) }}
            className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-sm overflow-hidden transition-all ${
              currentPlayingVerse === verse.number
                ? 'border-primary/40 shadow-primary/10'
                : 'border-slate-100 dark:border-slate-800'
            }`}
          >
            {/* Verse header */}
            <div className={`flex items-center justify-between px-4 py-3 ${currentPlayingVerse === verse.number ? 'bg-primary/5' : 'border-b border-slate-50 dark:border-slate-800'}`}>
              <div className="flex items-center gap-3">
                {/* Diamond number */}
                <div className="relative w-9 h-9 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
                    <rect x="3" y="3" width="30" height="30" rx="6" transform="rotate(45 18 18)" fill="currentColor" className="text-primary/15"/>
                    <rect x="3" y="3" width="30" height="30" rx="6" transform="rotate(45 18 18)" stroke="currentColor" strokeWidth="1.5" className="text-primary/30"/>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-primary">
                    {verse.number}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleCopyVerse(verse)}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                </button>
                <button
                  onClick={() => setShareTarget(verse)}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">share</span>
                </button>
                <button
                  onClick={() => handleBookmarkVerse(verse.number)}
                  className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${isVerseBookmarked(verse.number) ? 'text-primary' : 'text-slate-400 hover:text-primary'}`}
                >
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: isVerseBookmarked(verse.number) ? "'FILL' 1" : "'FILL' 0" }}>
                    bookmark
                  </span>
                </button>
                <button
                  onClick={() => handlePlayVerse(verse.number)}
                  disabled={!verse.audio[selectedReciterId]}
                  className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
                    currentPlayingVerse === verse.number
                      ? 'bg-primary text-white'
                      : 'text-slate-400 hover:text-primary disabled:opacity-30'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {currentPlayingVerse === verse.number ? 'pause_circle' : 'volume_up'}
                  </span>
                </button>
              </div>
            </div>

            {/* Verse content */}
            <div className="px-4 py-5">
              {/* Arabic */}
              {(showArabic || isTestMode) && (
                <div
                  className="text-right leading-[2.5] mb-5 text-slate-900 dark:text-slate-50 transition-all font-arabic"
                  dir="rtl"
                  style={{ fontSize: `${arabicFontSize}px` }}
                >
                  {isTestMode ? (
                    <TestModeText
                      text={verse.arabic}
                      verseKey={`${surahNumber}-${verse.number}`}
                      difficulty={testDifficulty}
                      revealedWords={revealedWords}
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

              {/* Latin */}
              {showLatin && !isTestMode && (
                <p className="text-sm italic text-slate-400 mb-3">{verse.latin}</p>
              )}

              {/* Translation */}
              {showTranslation && !isTestMode && (
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{verse.translation}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {shareTarget && surahDetail && (
        <QuranShareModal
          verse={shareTarget}
          surahName={surahDetail.name}
          surahNumber={surahNumber}
          open={!!shareTarget}
          onClose={() => setShareTarget(null)}
        />
      )}

      {/* Settings Modal */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSettingsOpen(false)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />

            <motion.div
              initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#0f1923] rounded-b-3xl shadow-2xl flex flex-col p-5"
            >
              <div className="flex items-center justify-between mt-2 mb-6">
                <h2 className="text-lg font-bold">Tampilan Bacaan</h2>
                <button onClick={() => setSettingsOpen(false)} className="size-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors">
                  <span className="material-symbols-outlined text-slate-500 text-lg">close</span>
                </button>
              </div>

              {/* Toggles */}
              <div className="space-y-4 mb-8">
                {[
                  { label: 'Teks Arab', state: showArabic, set: setShowArabic },
                  { label: 'Teks Latin', state: showLatin, set: setShowLatin },
                  { label: 'Terjemahan', state: showTranslation, set: setShowTranslation },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.label}</span>
                    <button
                      onClick={() => item.set(!item.state)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${item.state ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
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

              {/* Font Size Slider */}
              <div className="mb-2">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Ukuran Teks Arab</span>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">{arabicFontSize}px</span>
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={() => setArabicFontSize(v => Math.max(16, v - 2))} className="size-8 rounded-full bg-slate-100 flex items-center justify-center dark:bg-slate-800 text-slate-500 hover:text-primary transition-transform active:scale-95">
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <input
                    type="range" min="16" max="48" step="2"
                    value={arabicFontSize}
                    onChange={(e) => setArabicFontSize(Number(e.target.value))}
                    className="flex-1 accent-primary h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                  />
                  <button onClick={() => setArabicFontSize(v => Math.min(48, v + 2))} className="size-8 rounded-full bg-slate-100 flex items-center justify-center dark:bg-slate-800 text-slate-500 hover:text-primary transition-transform active:scale-95">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>

              {/* Handle at bottom */}
              <div className="flex justify-center mt-6 mb-2">
                <div className="w-12 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper Component for Test Mode
function TestModeText({ text, verseKey, difficulty, revealedWords, onReveal }: {
  text: string;
  verseKey: string;
  difficulty: 'easy' | 'hard';
  revealedWords: Set<string>;
  onReveal: (key: string) => void;
}) {
  const words = text.split(' ');
  return (
    <div className="flex flex-wrap gap-x-2 gap-y-1 justify-end" dir="rtl">
      {words.map((word, index) => {
        const wordKey = `${verseKey}-${index}`;
        const hash = word.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + index;
        const shouldHide = difficulty === 'easy' ? hash % 3 === 0 : hash % 3 !== 0;
        const isRevealed = revealedWords.has(wordKey);

        if (!shouldHide || isRevealed) {
          return (
            <span key={index} className={isRevealed ? 'text-primary' : ''}>
              {word}
            </span>
          );
        }
        return (
          <span
            key={index}
            onClick={() => onReveal(wordKey)}
            className="cursor-pointer select-none bg-slate-200 dark:bg-slate-700 rounded px-2 min-w-[30px] text-transparent border-b-2 border-dashed border-slate-400 transition-colors"
            title="Ketuk untuk melihat"
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}