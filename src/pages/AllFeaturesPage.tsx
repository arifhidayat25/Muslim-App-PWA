import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const featureCategories = [
  {
    title: 'Ibadah',
    icon: 'mosque',
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    features: [
      { label: "Al-Qur'an", icon: 'menu_book', path: '/quran', sub: '114 Surah' },
      { label: 'Jadwal Sholat', icon: 'prayer_times', path: '/prayer', sub: '5 Waktu' },
      { label: 'Panduan Sholat', icon: 'featured_play_list', path: '/sholat', sub: 'Tata Cara' },
      { label: 'Kiblat', icon: 'explore', path: '/qibla', sub: 'Arah Makkah' },
      { label: 'Niat Sholat', icon: 'front_hand', path: '/niat', sub: 'Bacaan Niat' },
      { label: 'Doa', icon: 'volunteer_activism', path: '/doa', sub: 'Doa Harian' },
    ],
  },
  {
    title: 'Dzikir & Wirid',
    icon: 'fingerprint',
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    features: [
      { label: 'Dzikir', icon: 'fingerprint', path: '/dhikr', sub: 'Hitung Tasbih' },
      { label: 'Dzikr Sunnah', icon: 'auto_stories', path: '/dzikr-sunnah', sub: 'Setelah Sholat' },
      { label: 'Asmaul Husna', icon: 'auto_awesome', path: '/asmaul-husna', sub: '99 Nama Allah' },
    ],
  },
  {
    title: 'Ilmu & Informasi',
    icon: 'school',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    features: [
      { label: 'Hadits Harian', icon: 'auto_stories', path: '/hadith', sub: 'Hadits Shahih' },
      { label: 'Kalender Islam', icon: 'event', path: '/calendar', sub: 'Hijriyah' },
      { label: 'Cari Masjid', icon: 'mosque', path: '/mosque-finder', sub: 'Masjid Terdekat' },
    ],
  },
  {
    title: 'Aktivitas Saya',
    icon: 'person',
    color: 'text-sky-600 dark:text-sky-400',
    bg: 'bg-sky-50 dark:bg-sky-900/20',
    features: [
      { label: 'Bookmark', icon: 'bookmark', path: '/bookmarks', sub: 'Ayat Tersimpan' },
      { label: 'Riwayat Bacaan', icon: 'history', path: '/read-history', sub: 'Terakhir Dibaca' },
      { label: 'Target Khatam', icon: 'flag', path: '/khatam', sub: 'Progress Khatam' },
    ],
  },
];

const allSearchable = featureCategories.flatMap((cat) =>
  cat.features.map((f) => ({ ...f, category: cat.title }))
);

export function AllFeaturesPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? allSearchable.filter(
        (f) =>
          f.label.toLowerCase().includes(query.toLowerCase()) ||
          f.sub.toLowerCase().includes(query.toLowerCase()) ||
          f.category.toLowerCase().includes(query.toLowerCase())
      )
    : null;

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="size-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center pr-9">Semua Fitur</h1>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-2.5">
            <span className="material-symbols-outlined text-slate-400 text-lg shrink-0" style={{ fontSize: 20, lineHeight: 1 }}>search</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari fitur..."
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-slate-400 shrink-0">
                <span className="material-symbols-outlined text-base" style={{ lineHeight: 1 }}>close</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 pb-28 pt-4 space-y-6">
        {/* Search Results */}
        {filtered ? (
          <section>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              {filtered.length} hasil untuk "{query}"
            </p>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <span className="material-symbols-outlined text-5xl mb-3">search_off</span>
                <p className="text-sm font-medium">Fitur tidak ditemukan</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {filtered.map((feat, i) => (
                  <FeatureCard key={feat.path} feat={feat} delay={i * 0.04} />
                ))}
              </div>
            )}
          </section>
        ) : (
          /* Category Groups */
          featureCategories.map((cat, catIdx) => (
            <motion.section
              key={cat.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.07 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-3">
                <div className={`size-7 rounded-lg ${cat.bg} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-base ${cat.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                    {cat.icon}
                  </span>
                </div>
                <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest">
                  {cat.title}
                </h2>
              </div>

              {/* Feature Grid */}
              <div className="grid grid-cols-3 gap-3">
                {cat.features.map((feat, i) => (
                  <FeatureCard key={feat.path} feat={feat} delay={catIdx * 0.07 + i * 0.04} />
                ))}
              </div>
            </motion.section>
          ))
        )}
      </main>
    </div>
  );
}

function FeatureCard({
  feat,
  delay,
}: {
  feat: { label: string; icon: string; path: string; sub: string };
  delay: number;
}) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay }}>
      <Link
        to={feat.path}
        className="group flex flex-col items-center gap-2 bg-white dark:bg-slate-900 rounded-2xl p-3 border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all text-center"
      >
        <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {feat.icon}
          </span>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors leading-tight">
            {feat.label}
          </p>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-tight">{feat.sub}</p>
        </div>
      </Link>
    </motion.div>
  );
}
