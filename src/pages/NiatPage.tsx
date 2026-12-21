import { motion } from 'motion/react';
import { useState } from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '../components/ui/PageHeader';

const niatSholat = [
  {
    id: 'subuh',
    name: 'Niat Sholat Subuh',
    arabic: 'أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: "Ushalli fardhash shubhi rak'ataini mustaqbilal qiblati adaa-an lillaahi ta'aala.",
    translation: "Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta'ala.",
    rakaat: 2,
  },
  {
    id: 'dzuhur',
    name: 'Niat Sholat Dzuhur',
    arabic: 'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: "Ushalli fardhazh zhuhri arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala.",
    translation: "Aku berniat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta'ala.",
    rakaat: 4,
  },
  {
    id: 'ashar',
    name: 'Niat Sholat Ashar',
    arabic: 'أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: "Ushalli fardhal 'ashri arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala.",
    translation: "Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta'ala.",
    rakaat: 4,
  },
  {
    id: 'maghrib',
    name: 'Niat Sholat Maghrib',
    arabic: 'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلاَثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: "Ushalli fardhal maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala.",
    translation: "Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta'ala.",
    rakaat: 3,
  },
  {
    id: 'isya',
    name: 'Niat Sholat Isya',
    arabic: 'أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: "Ushalli fardhal 'isyaa-i arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala.",
    translation: "Aku berniat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta'ala.",
    rakaat: 4,
  },
];

const bacaanSholat = [
  { id: 'takbiratul-ihram', name: 'Takbiratul Ihram', arabic: 'اللّهُ أَكْبَرُ', latin: 'Allahu Akbar', translation: 'Allah Maha Besar', step: 1, category: 'Berdiri' },
  { id: 'doa-iftitah', name: 'Doa Iftitah', arabic: 'اللّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلّهِ كَثِيرًا وَسُبْحَانَ اللّهِ بُكْرَةً وَأَصِيلاً', latin: 'Allahu akbar kabira, walhamdulillahi katsira, wasubhanallahi bukratan wa-ashila...', translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak...', step: 2, category: 'Berdiri' },
  { id: 'al-fatihah', name: 'Surah Al-Fatihah', arabic: 'بِسْمِ اللّهِ الرَّحْمنِ الرَّحِيمِ. الْحَمْدُ للّهِ رَبِّ الْعَالَمِينَ', latin: 'Bismillahir rahmanir rahim. Alhamdulillahi rabbil alamin...', translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam...', step: 3, category: 'Berdiri' },
  { id: 'ruku', name: 'Bacaan Ruku', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ', latin: 'Subhana rabbiyal adzim wabihamdih', translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya', step: 4, category: 'Ruku' },
  { id: 'iktidal', name: "Bacaan I'tidal", arabic: 'سَمِعَ اللّهُ لِمَنْ حَمِدَهُ. رَبَّنَا لَكَ الْحَمْدُ', latin: "Sami'allahu liman hamidah. Rabbana lakal hamdu", translation: 'Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji', step: 5, category: "I'tidal" },
  { id: 'sujud', name: 'Bacaan Sujud', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: "Subhana rabbiyal a'la wabihamdih", translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya', step: 6, category: 'Sujud' },
  { id: 'duduk-antara-sujud', name: 'Duduk di Antara Dua Sujud', arabic: 'رَبِّ اغْفِرْلِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي', latin: "Rabbighfirli warhamni wajburni warfa'ni...", translation: 'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah aku, tinggikanlah aku...', step: 7, category: 'Duduk' },
  { id: 'tasyahud-awal', name: 'Tasyahud Awal', arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّهِ', latin: 'Attahiyyatul mubarakatush sholawaatuth thoyyibatu lillah...', translation: 'Segala penghormatan, keberkahan, sholawat dan kebaikan hanya bagi Allah...', step: 8, category: 'Duduk' },
  { id: 'tasyahud-akhir', name: 'Tasyahud Akhir', arabic: 'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', latin: "Allahumma sholli 'ala muhammad wa'ala ali muhammad...", translation: 'Ya Allah, limpahkanlah sholawat atas Muhammad dan keluarga Muhammad...', step: 9, category: 'Duduk' },
  { id: 'salam', name: 'Salam', arabic: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللّهِ', latin: "Assalamu'alaikum warahmatullah", translation: 'Semoga salam sejahtera dan rahmat Allah untuk kalian semua', step: 10, category: 'Salam' },
];

export function NiatPage() {
  const [tab, setTab] = useState<'niat' | 'bacaan'>('niat');

  const bacaanGroups = bacaanSholat.reduce((acc, b) => {
    if (!acc[b.category]) acc[b.category] = [];
    acc[b.category].push(b);
    return acc;
  }, {} as Record<string, typeof bacaanSholat>);

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Disalin ke clipboard');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader title="Kumpulan Niat Sholat" subtitle="Lengkap Arab, Latin & terjemahan" />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-4 mt-1">
        {/* Tab switcher */}
        <div className="flex gap-1.5 p-1 bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-white/10 shadow-ns-soft">
          {([
            ['niat', 'Niat Sholat'],
            ['bacaan', 'Bacaan Sholat'],
          ] as const).map(([val, label]) => (
            <button
              type="button"
              key={val}
              onClick={() => setTab(val)}
              className={`flex-1 py-2 rounded-xl text-xs font-display font-bold transition-all ${
                tab === val
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-[#75857E] dark:text-[#8FB2A4]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'niat' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {niatSholat.map((niat, i) => (
              <motion.article
                key={niat.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[10px] font-bold shrink-0">
                      Fardu · {niat.rakaat}R
                    </span>
                    <h3 className="font-display font-bold text-sm leading-snug">{niat.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(`${niat.name}\n\n${niat.arabic}\n\n${niat.translation}`)}
                    aria-label="Salin Niat"
                    className="size-8 rounded-full flex items-center justify-center text-[#75857E] hover:text-primary hover:bg-primary-soft/50 transition-colors shrink-0"
                  >
                    <Copy className="size-4" />
                  </button>
                </div>

                <div className="bg-surface-subtle dark:bg-white/5 rounded-2xl border border-[#ECF1EE] dark:border-white/5 p-3.5 mb-3">
                  <p className="font-arabic text-right text-xl leading-[2.1] text-emerald-deep dark:text-white break-words">
                    {niat.arabic}
                  </p>
                </div>

                <p className="text-[11.5px] font-semibold text-primary dark:text-primary-bright mb-1">
                  {niat.latin}
                </p>
                <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                  {niat.translation}
                </p>
              </motion.article>
            ))}
          </div>
        )}

        {tab === 'bacaan' &&
          Object.entries(bacaanGroups).map(([category, bacaans], ci) => (
            <motion.section
              key={category}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.04 }}
              className="space-y-3"
            >
              <span className="inline-block bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright px-3 py-1 rounded-full text-[11px] font-bold">
                {category}
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {bacaans.map((b) => (
                  <div
                    key={b.id}
                    className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="size-7 rounded-lg bg-primary text-white flex items-center justify-center text-xs font-display font-bold shrink-0">
                          {b.step}
                        </span>
                        <p className="font-display font-bold text-sm leading-snug">{b.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(b.arabic)}
                        aria-label="Salin Bacaan"
                        className="size-8 rounded-full flex items-center justify-center text-[#75857E] hover:text-primary shrink-0"
                      >
                        <Copy className="size-4" />
                      </button>
                    </div>

                    <div className="bg-surface-subtle dark:bg-white/5 rounded-2xl border border-[#ECF1EE] dark:border-white/5 p-3.5 mb-2.5">
                      <p className="font-arabic text-right text-xl leading-[2.1] text-emerald-deep dark:text-white break-words">
                        {b.arabic}
                      </p>
                    </div>
                    <p className="text-[11.5px] font-semibold text-primary dark:text-primary-bright mb-1">
                      {b.latin}
                    </p>
                    <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                      {b.translation}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
      </main>
    </div>
  );
}
