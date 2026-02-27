import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';

const niatSholat = [
  { id: 'subuh', name: 'Subuh', arabic: 'أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: "Ushalli fardha shubhi rok'ataini mustaqbilal qiblati adaa-an lillaahi ta'aala", translation: "Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta'ala", rakaat: 2, color: 'bg-orange-100 text-orange-500' },
  { id: 'dzuhur', name: 'Dzuhur', arabic: 'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: "Ushalli fardha dhuhri arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala", translation: "Aku berniat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta'ala", rakaat: 4, color: 'bg-yellow-100 text-yellow-600' },
  { id: 'ashar', name: 'Ashar', arabic: 'أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: "Ushalli fardha 'ashri arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala", translation: "Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta'ala", rakaat: 4, color: 'bg-blue-100 text-blue-500' },
  { id: 'maghrib', name: 'Maghrib', arabic: 'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلاَثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: "Ushalli fardha maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala", translation: "Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta'ala", rakaat: 3, color: 'bg-purple-100 text-purple-500' },
  { id: 'isya', name: 'Isya', arabic: 'أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: "Ushalli fardha 'isyaa-i arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aala", translation: "Aku berniat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta'ala", rakaat: 4, color: 'bg-slate-200 text-slate-600' },
];

const bacaanSholat = [
  { id: 'takbiratul-ihram', name: 'Takbiratul Ihram', arabic: 'اللّهُ أَكْبَرُ', latin: 'Allahu Akbar', translation: 'Allah Maha Besar', step: 1, category: 'Berdiri' },
  { id: 'doa-iftitah', name: 'Doa Iftitah', arabic: 'اللّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلّهِ كَثِيرًا وَسُبْحَانَ اللّهِ بُكْرَةً وَأَصِيلاً', latin: 'Allahu akbar kabira, walhamdulillahi katsira, wasubhanallahi bukratan wa-ashila...', translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak...', step: 2, category: 'Berdiri' },
  { id: 'al-fatihah', name: 'Surah Al-Fatihah', arabic: 'بِسْمِ اللّهِ الرَّحْمنِ الرَّحِيمِ. الْحَمْدُ للّهِ رَبِّ الْعَالَمِينَ', latin: 'Bismillahir rahmanir rahim. Alhamdulillahi rabbil alamin...', translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam...', step: 3, category: 'Berdiri' },
  { id: 'ruku', name: 'Bacaan Ruku', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ', latin: 'Subhana rabbiyal adzim wabihamdih', translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya', step: 4, category: 'Ruku' },
  { id: 'iktidal', name: "Bacaan I'tidal", arabic: 'سَمِعَ اللّهُ لِمَنْ حَمِدَهُ. رَبَّنَا لَكَ الْحَمْدُ', latin: "Sami'allahu liman hamidah. Rabbana lakal hamdu", translation: 'Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji', step: 5, category: "I'tidal" },
  { id: 'sujud', name: 'Bacaan Sujud', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: "Subhana rabbiyal a'la wabihamdih", translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya', step: 6, category: 'Sujud' },
  { id: 'duduk-antara-sujud', name: 'Duduk di Antara Dua Sujud', arabic: 'رَبِّ اغْفِرْلِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي', latin: 'Rabbighfirli warhamni wajburni warfa\'ni...', translation: 'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah aku, tinggikanlah aku...', step: 7, category: 'Duduk' },
  { id: 'tasyahud-awal', name: 'Tasyahud Awal', arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّهِ', latin: 'Attahiyyatul mubarakatush sholawaatuth thoyyibatu lillah...', translation: 'Segala penghormatan, keberkahan, sholawat dan kebaikan hanya bagi Allah...', step: 8, category: 'Duduk' },
  { id: 'tasyahud-akhir', name: 'Tasyahud Akhir', arabic: 'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', latin: 'Allahumma sholli \'ala muhammad wa\'ala ali muhammad...', translation: 'Ya Allah, limpahkanlah sholawat atas Muhammad dan keluarga Muhammad...', step: 9, category: 'Duduk' },
  { id: 'salam', name: 'Salam', arabic: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللّهِ', latin: "Assalamu'alaikum warahmatullah", translation: 'Semoga salam sejahtera dan rahmat Allah untuk kalian semua', step: 10, category: 'Salam' },
];

export function NiatPage() {
  const navigate = useNavigate();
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
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24 font-display">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Panduan Sholat</h1>
        <div className="w-10" />
      </header>

      {/* Tab switcher */}
      <div className="flex gap-2 mx-4 mt-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
        {([['niat', 'Niat Sholat'], ['bacaan', 'Bacaan Sholat']] as const).map(([val, label]) => (
          <button key={val} onClick={() => setTab(val)}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${tab === val ? 'bg-white dark:bg-slate-900 text-primary shadow-sm' : 'text-slate-500'}`}
          >{label}</button>
        ))}
      </div>

      <main className="px-4 py-5 space-y-4">
        {tab === 'niat' && niatSholat.map((niat, i) => (
          <motion.div key={niat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${niat.color}`}>
                    {niat.rakaat}R
                  </div>
                  <h3 className="font-bold">{niat.name}</h3>
                </div>
                <button onClick={() => copyText(niat.arabic)} className="flex items-center gap-1 text-xs text-primary font-bold">
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                </button>
              </div>
              <div className="p-4 space-y-3">
                <div className="bg-primary/5 rounded-xl p-4">
                  <p className="text-right text-xl leading-loose text-slate-800 dark:text-slate-100" dir="rtl" style={{ fontFamily: 'serif' }}>{niat.arabic}</p>
                </div>
                <div className="space-y-2">
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Latin</p>
                    <p className="text-sm italic text-slate-700 dark:text-slate-200">{niat.latin}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Artinya</p>
                    <p className="text-sm text-slate-700 dark:text-slate-200">{niat.translation}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {tab === 'bacaan' && Object.entries(bacaanGroups).map(([category, bacaans], ci) => (
          <motion.div key={category} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.05 }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">{category}</span>
            </div>
            <div className="space-y-3">
              {bacaans.map((b) => (
                <div key={b.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between p-4 border-b border-slate-50 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-extrabold">{b.step}</div>
                      <p className="font-bold text-sm">{b.name}</p>
                    </div>
                    <button onClick={() => copyText(b.arabic)} className="text-primary">
                      <span className="material-symbols-outlined text-sm">content_copy</span>
                    </button>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="bg-primary/5 rounded-xl p-4">
                      <p className="text-right text-xl leading-loose" dir="rtl" style={{ fontFamily: 'serif' }}>{b.arabic}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                      <p className="text-xs font-bold text-slate-400 mb-1">Latin</p>
                      <p className="text-sm italic">{b.latin}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                      <p className="text-xs font-bold text-slate-400 mb-1">Artinya</p>
                      <p className="text-sm">{b.translation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </main>
    </div>
  );
}