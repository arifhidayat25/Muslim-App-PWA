import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../components/ui/card';
import { ChevronLeft, ChevronRight, Sparkles, Bookmark, BookmarkCheck, Share2, RotateCcw, Search, Grid, List, X, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import asmaulHusnaData from '../../dataAsmaulHusna.json';

const asmaulHusna = asmaulHusnaData.data;

export function AsmaulHusnaPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [bookmarked, setBookmarked] = useState([]);
  const [autoPlay, setAutoPlay] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showTafsir, setShowTafsir] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showGrid, setShowGrid] = useState(false);
  const [viewMode, setViewMode] = useState('card');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const current = asmaulHusna[currentIndex];

  // Load bookmarks dari localStorage
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('asmaulHusna_bookmarks');
    if (savedBookmarks) {
      setBookmarked(JSON.parse(savedBookmarks));
    }
  }, []);

  // Simpan bookmarks ke localStorage
  useEffect(() => {
    localStorage.setItem('asmaulHusna_bookmarks', JSON.stringify(bookmarked));
  }, [bookmarked]);

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (autoPlay) {
      interval = setInterval(() => {
        next();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [autoPlay, currentIndex]);

  // Search functionality
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      setShowSearchResults(false);
    } else {
      const results = asmaulHusna.filter(item =>
        item.latin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.translation_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.arabic.includes(searchQuery)
      );
      setSearchResults(results);
      setShowSearchResults(true);
    }
  }, [searchQuery]);

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % asmaulHusna.length);
  };

  const previous = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + asmaulHusna.length) % asmaulHusna.length);
  };

  const toggleBookmark = () => {
    if (bookmarked.includes(currentIndex)) {
      setBookmarked(bookmarked.filter(index => index !== currentIndex));
    } else {
      setBookmarked([...bookmarked, currentIndex]);
    }
  };

  const shareContent = async () => {
    const shareData = {
      title: `Asmaul Husna - ${current.latin}`,
      text: `${current.arabic} - ${current.latin}\n${current.translation_id}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(`${current.arabic} - ${current.latin}\n${current.translation_id}`);
      alert('Teks telah disalin ke clipboard!');
    }
  };

  const jumpToIndex = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setShowGrid(false);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  const resetProgress = () => {
    setCurrentIndex(0);
    setDirection(0);
  };

  // Navigasi dengan keyboard
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') previous();
      if (e.key === ' ') setAutoPlay(!autoPlay);
      if (e.key === 'Escape') {
        setShowGrid(false);
        setShowSearchResults(false);
        setSearchQuery('');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [autoPlay]);

  const jumpToBookmarked = () => {
    if (bookmarked.length > 0) {
      const firstBookmark = bookmarked[0];
      jumpToIndex(firstBookmark);
    }
  };

  const jumpToRandom = () => {
    const randomIndex = Math.floor(Math.random() * asmaulHusna.length);
    jumpToIndex(randomIndex);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white dark:from-yellow-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-amber-600 dark:from-yellow-700 dark:to-amber-700 text-white px-6 pt-12 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="size-6" />
          <h1>Asmaul Husna</h1>
        </div>
        <p className="opacity-90">99 Nama Allah Yang Maha Indah</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Search Bar dengan Results */}
        <div className="relative mb-4">
          <Card className="p-3 shadow-lg">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
                <input
                  type="text"
                  placeholder="Cari nama (latin, arab, atau terjemahan)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-transparent border-none focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchResults(false);
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    <X className="size-4 text-muted-foreground" />
                  </button>
                )}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowGrid(!showGrid)}
              >
                <Grid className="size-4" />
              </Button>
            </div>
          </Card>

          {/* Search Results Dropdown */}
          <AnimatePresence>
            {showSearchResults && searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 z-10 mt-1"
              >
                <Card className="p-2 max-h-60 overflow-y-auto shadow-xl">
                  <div className="space-y-1">
                    {searchResults.map((item, index) => (
                      <motion.button
                        key={item.index}
                        whileHover={{ scale: 1.02 }}
                        className="w-full p-3 text-left rounded-lg hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors"
                        onClick={() => jumpToIndex(parseInt(item.index) - 1)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="size-8 rounded-full bg-yellow-500 text-white flex items-center justify-center text-sm font-semibold">
                              {item.index}
                            </div>
                            <div>
                              <p className="font-semibold text-yellow-800 dark:text-yellow-200">
                                {item.arabic}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {item.latin} - {item.translation_id}
                              </p>
                            </div>
                          </div>
                          {bookmarked.includes(parseInt(item.index) - 1) && (
                            <BookmarkCheck className="size-4 text-yellow-600 fill-yellow-600" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* No Results Message */}
          <AnimatePresence>
            {showSearchResults && searchResults.length === 0 && searchQuery.trim() !== '' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 z-10 mt-1"
              >
                <Card className="p-4 text-center">
                  <p className="text-muted-foreground">
                    Tidak ditemukan hasil untuk "<strong>{searchQuery}</strong>"
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Coba kata kunci lain dalam bahasa Latin, Arab, atau Indonesia
                  </p>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress dengan Quick Actions */}
        <Card className="p-4 mb-6 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-muted-foreground">Nama ke-{current.index} dari 99</span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={jumpToRandom}
                className="text-xs"
              >
                🎲 Acak
              </Button>
              {bookmarked.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={jumpToBookmarked}
                  className="text-xs"
                >
                  📑 Bookmark ({bookmarked.length})
                </Button>
              )}
            </div>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-3">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-600 to-amber-600 dark:from-yellow-500 dark:to-amber-500"
              initial={{ width: 0 }}
              animate={{ width: `${(parseInt(current.index) / 99) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          
          {/* Quick Number Navigation */}
          <div className="flex gap-1 overflow-x-auto pb-1">
            {[1, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((num) => (
              <button
                key={num}
                onClick={() => jumpToIndex(num - 1)}
                className={`
                  px-2 py-1 text-xs rounded transition-all flex-shrink-0
                  ${currentIndex === num - 1 
                    ? 'bg-yellow-600 text-white' 
                    : 'bg-muted hover:bg-muted-foreground/20'
                  }
                `}
              >
                {num}
              </button>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTranslation(!showTranslation)}
            className={`flex-shrink-0 ${showTranslation ? 'bg-yellow-100 border-yellow-300' : ''}`}
          >
            {showTranslation ? '🙈' : '👁️'} Terjemahan
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTafsir(!showTafsir)}
            className={`flex-shrink-0 ${showTafsir ? 'bg-yellow-100 border-yellow-300' : ''}`}
          >
            {showTafsir ? '🙈' : '📖'} Tafsir
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAutoPlay(!autoPlay)}
            className={`flex-shrink-0 ${autoPlay ? 'bg-green-100 border-green-300 text-green-700' : ''}`}
          >
            {autoPlay ? '⏸️' : '▶️'} Auto-play
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={resetProgress}
            className="flex-shrink-0"
          >
            <RotateCcw className="size-3 mr-1" />
            Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === 'card' ? 'list' : 'card')}
            className="flex-shrink-0"
          >
            {viewMode === 'card' ? <List className="size-3" /> : <Grid className="size-3" />}
          </Button>
        </div>

        {/* Main Content berdasarkan View Mode */}
        {viewMode === 'card' ? (
          /* Card View */
          <div className="relative h-96 mb-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.index}
                custom={direction}
                initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute inset-0"
              >
                <Card className="h-full bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 p-8 flex flex-col items-center justify-center text-center border-yellow-200 dark:border-yellow-800 shadow-xl">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6 w-full"
                  >
                    <div className="flex justify-between items-start w-full">
                      <motion.div 
                        className="size-12 rounded-full bg-gradient-to-br from-yellow-600 to-amber-600 dark:from-yellow-500 dark:to-amber-500 text-white flex items-center justify-center shadow-lg cursor-pointer"
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setShowGrid(true)}
                      >
                        <span className="text-lg font-semibold">{current.index}</span>
                      </motion.div>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={toggleBookmark}
                          className="rounded-full"
                        >
                          {bookmarked.includes(currentIndex) ? (
                            <BookmarkCheck className="size-5 text-yellow-600 fill-yellow-600" />
                          ) : (
                            <Bookmark className="size-5" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={shareContent}
                          className="rounded-full"
                        >
                          <Share2 className="size-5" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <motion.p 
                        className="text-yellow-800 dark:text-yellow-200 leading-tight"
                        style={{ fontSize: '3.5rem', lineHeight: 1.2 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        {current.arabic}
                      </motion.p>
                      
                      <motion.h2 
                        className="text-yellow-600 dark:text-yellow-400 text-xl font-semibold"
                        whileHover={{ scale: 1.05 }}
                      >
                        {current.latin}
                      </motion.h2>

                      <AnimatePresence>
                        {showTranslation && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-muted-foreground text-lg"
                          >
                            {current.translation_id}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <AnimatePresence>
                        {showTafsir && current.tafsir && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-white/50 dark:bg-black/20 p-3 rounded-lg mt-2"
                          >
                            <p className="text-sm text-muted-foreground">
                              <strong>Tafsir:</strong> {current.tafsir}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* List View - MENGGUNAKAN HASIL PENCARIAN JIKA ADA */
          <Card className="p-4 mb-6 max-h-96 overflow-y-auto">
            <div className="space-y-3">
              {(showSearchResults && searchQuery ? searchResults : asmaulHusna).map((item, index) => (
                <motion.div
                  key={item.index}
                  whileHover={{ scale: 1.02 }}
                  className={`
                    p-3 rounded-lg border cursor-pointer transition-all
                    ${currentIndex === parseInt(item.index) - 1
                      ? 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900 dark:border-yellow-700'
                      : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'
                    }
                  `}
                  onClick={() => jumpToIndex(parseInt(item.index) - 1)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-yellow-500 text-white flex items-center justify-center text-sm font-semibold">
                        {item.index}
                      </div>
                      <div>
                        <p className="font-semibold text-lg text-yellow-800 dark:text-yellow-200">
                          {item.arabic}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.latin} - {item.translation_id}
                        </p>
                      </div>
                    </div>
                    {bookmarked.includes(parseInt(item.index) - 1) && (
                      <BookmarkCheck className="size-4 text-yellow-600 fill-yellow-600" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mb-6">
          <Button
            variant="outline"
            size="lg"
            className="flex-1"
            onClick={previous}
          >
            <ChevronLeft className="size-5 mr-2" />
            Sebelumnya
          </Button>
          <Button
            size="lg"
            className="flex-1 bg-yellow-600 hover:bg-yellow-700"
            onClick={next}
          >
            Selanjutnya
            <ChevronRight className="size-5 ml-2" />
          </Button>
        </div>

        {/* Grid Modal */}
        <AnimatePresence>
          {showGrid && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowGrid(false)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Pilih Asmaul Husna</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowGrid(false)}
                  >
                    <X className="size-5" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {asmaulHusna.map((item) => (
                    <motion.button
                      key={item.index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => jumpToIndex(parseInt(item.index) - 1)}
                      className={`
                        aspect-square rounded-xl flex flex-col items-center justify-center transition-all relative
                        ${parseInt(item.index) - 1 === currentIndex
                          ? 'bg-yellow-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-800 hover:bg-yellow-100 dark:hover:bg-yellow-900'
                        }
                        ${bookmarked.includes(parseInt(item.index) - 1) ? 'ring-2 ring-yellow-400' : ''}
                      `}
                    >
                      <span className="text-sm font-semibold">{item.index}</span>
                      {bookmarked.includes(parseInt(item.index) - 1) && (
                        <div className="absolute top-1 right-1 size-2 bg-yellow-400 rounded-full" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bookmarked Items */}
        {bookmarked.length > 0 && (
          <Card className="p-4 mb-6">
            <p className="text-muted-foreground mb-3">Nama Tersimpan</p>
            <div className="flex flex-wrap gap-2">
              {bookmarked.map((index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => jumpToIndex(index)}
                  className={`
                    px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2
                    ${index === currentIndex
                      ? 'bg-yellow-600 text-white'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }
                  `}
                >
                  <span>{asmaulHusna[index].index}</span>
                  <span>{asmaulHusna[index].latin}</span>
                </motion.button>
              ))}
            </div>
          </Card>
        )}

        {/* Info */}
        <Card className="p-4 bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800">
          <motion.p 
            className="text-center text-yellow-900 dark:text-yellow-100 italic"
            whileHover={{ scale: 1.02 }}
          >
            "Dan Allah memiliki Asma'ul Husna (nama-nama yang terbaik), maka bermohonlah kepada-Nya dengan menyebut nama-nama itu."
          </motion.p>
          <p className="text-center text-yellow-600 dark:text-yellow-400 mt-2">
            (QS. Al-A'raf: 180)
          </p>
        </Card>

        {/* Keyboard Shortcuts Info */}
        <Card className="p-4 mt-4 text-center">
          <p className="text-sm text-muted-foreground">
            💡 Tips: Gunakan <kbd>←</kbd> <kbd>→</kbd> untuk navigasi, <kbd>Spasi</kbd> untuk auto-play, <kbd>ESC</kbd> untuk tutup
          </p>
        </Card>
      </div>
    </div>
  );
}