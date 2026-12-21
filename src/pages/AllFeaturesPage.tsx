import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, SearchX, X } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';

const featureCategories = [
  {
    title: 'Ibadah & Al-Qur\'an',
    icon: 'mosque',
    color: 'text-primary dark:text-primary-bright',
    bg: 'bg-primary-soft dark:bg-primary/20',
    features: [
      { label: "Al-Qur'an", icon: 'menu_book', path: '/quran', sub: '114 Surah' },
      { label: 'Jadwal Sholat', icon: 'prayer_times', path: '/prayer', sub: '5 Waktu' },
      { label: 'Panduan Sholat', icon: 'featured_play_list', path: '/sholat', sub: 'Tata Cara' },
      { label: 'Arah Kiblat', icon: 'explore', path: '/qibla', sub: 'Kompas' },
      { label: 'Niat Sholat', icon: 'front_hand', path: '/niat', sub: 'Lengkap' },
      { label: 'Doa Harian', icon: 'volunteer_activism', path: '/doa', sub: 'Mustajab' },
    ],
  },
  {
    title: 'Dzikir & Asmaul Husna',
    icon: 'fingerprint',
    color: 'text-[#0C7D71] dark:text-teal-300',
    bg: 'bg-[#E6F4F2] dark:bg-teal-900/30',
    features: [
      { label: 'Tasbih Digital', icon: 'fingerprint', path: '/dhikr', sub: 'Hitung Dzikir' },
      { label: 'Dzikir Sunnah', icon: 'auto_stories', path: '/dzikr-sunnah', sub: 'Pagi & Petang' },
      { label: 'Asmaul Husna', icon: 'auto_awesome', path: '/asmaul-husna', sub: '99 Nama' },
    ],
  },
  {
    title: 'Ilmu & Layanan',
    icon: 'school',
    color: 'text-gold-deep dark:text-gold',
    bg: 'bg-gold-soft dark:bg-amber-900/30',
    features: [
      { label: 'Hadits Harian', icon: 'auto_stories', path: '/hadith', sub: 'Kitab Shahih' },
      { label: 'Kalender Islami', icon: 'event', path: '/calendar', sub: 'Hijriah' },
      { label: 'Cari Masjid', icon: 'mosque', path: '/mosque-finder', sub: 'Terdekat' },
    ],
  },
  {
    title: 'Aktivitas Saya',
    icon: 'person',
    color: 'text-amber-streak dark:text-amber-300',
    bg: 'bg-amber-soft dark:bg-orange-900/30',
    features: [
      { label: 'Bookmark Ayat', icon: 'bookmark', path: '/bookmarks', sub: 'Tersimpan' },
      { label: 'Riwayat Bacaan', icon: 'history', path: '/read-history', sub: 'Sesi Baca' },
      { label: 'Target Khatam', icon: 'flag', path: '/khatam', sub: 'Progres' },
    ],
  },
];

const allSearchable = featureCategories.flatMap((cat) =>
  cat.features.map((f) => ({ ...f, category: cat.title }))
);

export function AllFeaturesPage() {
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
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader title="Eksplorasi Ibadah" subtitle="Semua fitur dan layanan harian NurSalam" showBack={false} />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-6 mt-1">
        {/* Search */}
        <div className="flex items-center bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 h-11 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
          <Search className="size-4 text-[#75857E] dark:text-[#8FB2A4] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari fitur (Al-Qur'an, Kiblat, Hadits...)"
            className="flex-1 bg-transparent px-2.5 text-[13px] text-[#0F1B17] dark:text-white outline-none placeholder:text-[#75857E] dark:placeholder:text-[#8FB2A4]"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="text-[#75857E]">
              <X className="size-4" />
            </button>
          )}
        </div>

        {filtered ? (
          <section>
            <p className="text-xs font-bold text-[#75857E] dark:text-[#8FB2A4] uppercase tracking-wider mb-3">
              {filtered.length} hasil untuk &ldquo;{query}&rdquo;
            </p>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-14 text-[#75857E] bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10">
                <SearchX className="size-10 mb-2 opacity-60" />
                <p className="text-sm font-medium">Fitur tidak ditemukan</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 min-[360px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {filtered.map((feat, i) => (
                  <FeatureCard key={feat.path} feat={feat} delay={i * 0.03} />
                ))}
              </div>
            )}
          </section>
        ) : (
          featureCategories.map((cat, catIdx) => (
            <motion.section
              key={cat.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.05 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`size-7 rounded-[10px] ${cat.bg} flex items-center justify-center`}>
                  <span
                    className={`material-symbols-outlined text-base ${cat.color}`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {cat.icon}
                  </span>
                </div>
                <h2 className="font-display text-sm font-bold text-[#0F1B17] dark:text-white">
                  {cat.title}
                </h2>
              </div>

              <div className="grid grid-cols-2 min-[360px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {cat.features.map((feat, i) => (
                  <FeatureCard key={feat.path} feat={feat} delay={catIdx * 0.05 + i * 0.03} />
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
    <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay }}>
      <Link
        to={feat.path}
        className="group flex flex-col items-center gap-2 bg-white dark:bg-card-dark rounded-[18px] p-3 border border-border-light dark:border-white/10 shadow-ns-soft hover:border-primary/40 active:scale-95 transition-all text-center h-full"
      >
        <div className="size-11 rounded-[13px] bg-primary-soft dark:bg-primary/15 flex items-center justify-center">
          <span
            className="material-symbols-outlined text-primary dark:text-primary-bright text-[22px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {feat.icon}
          </span>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold text-[#0F1B17] dark:text-white group-hover:text-primary transition-colors leading-tight">
            {feat.label}
          </p>
          <p className="text-[10px] text-[#75857E] dark:text-[#8FB2A4] font-medium mt-0.5 leading-tight">
            {feat.sub}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
