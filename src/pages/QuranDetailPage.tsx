import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Bookmark, Loader2, Volume2, Share2 } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { useSurahDetail } from '../hooks/useSurahDetail';
import { AudioPlayer } from '../components/AudioPlayer';
import { QuranService, Reciter } from '../lib/quran-service';

export function QuranDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const surahNumber = parseInt(id || '1');

  // Zustand state management
  const { setLastReadSurah, addBookmark, bookmarks } = useStore();

  // Fetching data
  const { surahDetail, loading, error } = useSurahDetail(surahNumber);

  // Local state for audio and UI
  const [selectedReciterId, setSelectedReciterId] = useState('05'); // Default: Misyari
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const [currentAudioUrl, setCurrentAudioUrl] = useState<string | null>(null);
  const [currentPlayingVerse, setCurrentPlayingVerse] = useState<number | null>(null);
  const [audioMode, setAudioMode] = useState<'full' | 'verse'>('full');

  useEffect(() => {
    // Set last read surah once data is loaded
    if (surahDetail) {
      setLastReadSurah(surahDetail.number);
    }
    // Load available reciters
    setReciters(QuranService.getRecitations());
  }, [surahDetail, setLastReadSurah]);

  // Effect to update the audio URL based on the selected mode
  useEffect(() => {
    if (!surahDetail) return;

    if (audioMode === 'full') {
      const fullAudioUrl = surahDetail.audioFull?.[selectedReciterId];
      setCurrentAudioUrl(fullAudioUrl || null);
      setCurrentPlayingVerse(null); // Clear verse selection
    } else {
      // In 'verse' mode, URL is set when a verse is clicked
      setCurrentAudioUrl(null);
      setCurrentPlayingVerse(null);
    }
  }, [audioMode, selectedReciterId, surahDetail]);

  const handlePlayVerse = (verseNumber: number) => {
    setAudioMode('verse'); // Switch to verse mode automatically
    if (currentPlayingVerse === verseNumber) {
      setCurrentPlayingVerse(null);
      setCurrentAudioUrl(null);
      return;
    }

    const verse = surahDetail?.verses.find(v => v.number === verseNumber);
    const audioUrl = verse?.audio?.[selectedReciterId];

    if (audioUrl) {
      setCurrentPlayingVerse(verseNumber);
      setCurrentAudioUrl(audioUrl);
      toast.info(`Memutar audio: Ayat ${verseNumber}`);
    } else {
      toast.error(`Audio untuk qari ini tidak tersedia di ayat ${verseNumber}.`);
    }
  };
  
  const handleModeChange = (mode: 'full' | 'verse') => {
    setAudioMode(mode);
    // Reset player when changing mode
    setCurrentPlayingVerse(null);
    setCurrentAudioUrl(null);
  }

  const isVerseBookmarked = (verseNumber: number) => {
    const bookmarkId = `surah-${surahNumber}-ayah-${verseNumber}`;
    return bookmarks.some(b => b.id === bookmarkId);
  };
  
  const handleBookmarkVerse = (verseNumber: number) => {
    if (!surahDetail) return;
    const bookmarkId = `surah-${surahNumber}-ayah-${verseNumber}`;
    addBookmark({
      id: bookmarkId,
      type: 'ayah',
      surahNumber: surahNumber,
      ayahNumber: verseNumber,
      title: `QS. ${surahDetail.name}: ${verseNumber}`,
      date: new Date().toISOString(),
    });
    toast.success(`Bookmark ditambahkan: QS. ${surahDetail.name}: ${verseNumber}`);
  };

  // ==================================================================
  // GUARD CLAUSES TO PREVENT BLANK SCREEN
  // ==================================================================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="size-8 animate-spin mx-auto mb-4 text-emerald-600" />
          <p>Memuat surah...</p>
        </Card>
      </div>
    );
  }

  if (error || !surahDetail) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-6 text-center">
          <h3 className="mb-2 text-destructive">Gagal Memuat Surah</h3>
          <p className="text-muted-foreground mb-4">{error || 'Data tidak ditemukan.'}</p>
          <Button variant="outline" onClick={() => navigate('/quran')}>
            Kembali ke Daftar Surah
          </Button>
        </Card>
      </div>
    );
  }
  // ==================================================================

  // Render the page only if data is available
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white px-6 pt-12 pb-8 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/quran')} className="text-white hover:bg-white/20">
            <ArrowLeft className="size-5" />
          </Button>
          <div className="flex-1">
            <h2>{surahDetail.name}</h2>
            <p className="opacity-90">{surahDetail.translation}</p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Badge variant="secondary" className="bg-white/20 text-white border-0">{surahDetail.revelation}</Badge>
          <Badge variant="secondary" className="bg-white/20 text-white border-0">{surahDetail.ayahs} Ayat</Badge>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="px-6 mt-6">
        {/* Audio Player and Reciter Selection */}
        <Card className="p-4 mb-6">
             <div className="flex items-center justify-between mb-2">
                <h4 className="text-emerald-600 dark:text-emerald-400">Pilih Qari</h4>
                <select 
                    value={selectedReciterId} 
                    onChange={(e) => setSelectedReciterId(e.target.value)} 
                    className="bg-background border rounded-lg px-3 py-1 text-sm"
                >
                  {reciters.map(reciter => (
                    <option key={reciter.id} value={reciter.id}>{reciter.name}</option>
                  ))}
                </select>
              </div>
            <div className="flex gap-2 my-4">
                <Badge variant={audioMode === 'full' ? 'default' : 'outline'} className="cursor-pointer" onClick={() => handleModeChange('full')}>Full Surah</Badge>
                <Badge variant={audioMode === 'verse' ? 'default' : 'outline'} className="cursor-pointer" onClick={() => handleModeChange('verse')}>Per Ayat</Badge>
            </div>
            {currentAudioUrl && (
                <div className="mt-4">
                    <AudioPlayer 
                        key={currentAudioUrl} 
                        audioUrl={currentAudioUrl} 
                        title={audioMode === 'full' ? `Surah ${surahDetail.name}` : `QS. ${surahDetail.name}: ${currentPlayingVerse}`}
                    />
                </div>
            )}
        </Card>

        {/* Bismillah */}
        {surahNumber !== 1 && surahNumber !== 9 && (
            <p className="text-center text-3xl font-mono my-8">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        )}

        {/* Verses List */}
        <div className="space-y-6 pb-6">
          {surahDetail.verses.map((verse) => (
            <Card key={verse.number} className={`p-4 transition-shadow ${currentPlayingVerse === verse.number ? 'ring-2 ring-emerald-500' : ''}`}>
               <div className="flex items-center justify-between mb-4">
                  <div className="size-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                    {verse.number}
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleBookmarkVerse(verse.number)}>
                      <Bookmark className={`size-4 ${isVerseBookmarked(verse.number) ? 'fill-current text-emerald-600' : ''}`} />
                    </Button>
                    <Button 
                      variant={currentPlayingVerse === verse.number ? "default" : "ghost"} 
                      size="icon" 
                      onClick={() => handlePlayVerse(verse.number)}
                      disabled={!verse.audio[selectedReciterId]}
                    >
                      <Volume2 className="size-4" />
                    </Button>
                  </div>
                </div>
              <p className="text-right text-2xl leading-loose font-mono mb-4">{verse.arabic}</p>
              <p className="text-muted-foreground text-sm mb-2 italic">{verse.latin}</p>
              <p className="text-sm">{verse.translation}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}