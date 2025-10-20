import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

// Data niat dan bacaan sholat sekarang berada di sini
const niatSholat = [
  { id: 'subuh', name: 'Subuh', arabic: 'أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: 'Ushalli fardha shubhi rok\'ataini mustaqbilal qiblati adaa-an lillaahi ta\'aala', translation: 'Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta\'ala', rakaat: 2 },
  { id: 'dzuhur', name: 'Dzuhur', arabic: 'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: 'Ushalli fardha dhuhri arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala', translation: 'Aku berniat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta\'ala', rakaat: 4 },
  { id: 'ashar', name: 'Ashar', arabic: 'أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: 'Ushalli fardha \'ashri arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala', translation: 'Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta\'ala', rakaat: 4 },
  { id: 'maghrib', name: 'Maghrib', arabic: 'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلاَثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: 'Ushalli fardha maghribi tsalaatsa raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala', translation: 'Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta\'ala', rakaat: 3 },
  { id: 'isya', name: 'Isya', arabic: 'أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى', latin: 'Ushalli fardha \'isyaa-i arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala', translation: 'Aku berniat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta\'ala', rakaat: 4 },
];

const bacaanSholat = [
  { id: 'takbiratul-ihram', name: 'Takbiratul Ihram', arabic: 'اللّهُ أَكْبَرُ', latin: 'Allahu Akbar', translation: 'Allah Maha Besar', step: 1, category: 'Berdiri' },
  { id: 'doa-iftitah', name: 'Doa Iftitah', arabic: 'اللّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلّهِ كَثِيرًا وَسُبْحَانَ اللّهِ بُكْرَةً وَأَصِيلاً. إِنِّى وَجَّهْتُ وَجْهِىَ لِلَّذِى فَطَرَ السَّمَاوَاتِ وَالأَرَْ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ', latin: 'Allahu akbar kabira, walhamdulillahi katsira, wasubhanallahi bukratan wa-ashila. Inni wajjahtu wajhiya lilladzii fathara assamawati wal ardha hanifan wa ma ana min al-musyrikin', translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah pada waktu pagi dan petang. Sesungguhnya aku hadapkan wajahku kepada Allah yang menciptakan langit dan bumi dengan penuh keikhlasan dan aku bukanlah dari golongan orang-orang musyrik', step: 2, category: 'Berdiri' },
  { id: 'al-fatihah', name: 'Surah Al-Fatihah', arabic: 'بِسْمِ اللّهِ الرَّحْمنِ الرَّحِيمِ. الْحَمْدُ للّهِ رَبِّ الْعَالَمِينَ. الرَّحْمنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وإِيَّاكَ نَسْتَعِينُ. اهدِنَا الصِّرَاطَ المُستَقِيمَ. صِرَاطَ الَّذِينَ أَنعَمتَ عَلَيهِمْ غَيرِ المَغضُوبِ عَلَيهِمْ وَلاَ الضَّالِّينَ', latin: 'Bismillahir rahmanir rahim. Alhamdulillahi rabbil alamin. Ar-rahmanir rahim. Maliki yaumid din. Iyyaka na\'budu wa iyyaka nasta\'in. Ihdinas shiratal mustaqim. Shiratalladzina an\'amta alaihim ghairil maghdubi alaihim waladdallin', translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam. Yang Maha Pengasih, Maha Penyayang. Pemilik hari pembalasan. Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami mohon pertolongan. Tunjukilah kami jalan yang lurus. (Yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat', step: 3, category: 'Berdiri' },
  { id: 'ruku', name: 'Bacaan Ruku', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ', latin: 'Subhana rabbiyal adzim wabihamdih', translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya', step: 4, category: 'Ruku' },
  { id: 'iktidal', name: 'Bacaan I\'tidal', arabic: 'سَمِعَ اللّهُ لِمَنْ حَمِدَهُ. رَبَّنَا لَكَ الْحَمْدُ', latin: 'Sami\'allahu liman hamidah. Rabbana lakal hamdu', translation: 'Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji', step: 5, category: 'I\'tidal' },
  { id: 'sujud', name: 'Bacaan Sujud', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: 'Subhana rabbiyal a\'la wabihamdih', translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya', step: 6, category: 'Sujud' },
  { id: 'duduk-antara-sujud', name: 'Duduk di Antara Dua Sujud', arabic: 'رَبِّ اغْفِرْلِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي', latin: 'Rabbighfirli warhamni wajburni warfa\'ni warzuqni wahdini wa\'afini', translation: 'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah aku, tinggikanlah aku, berilah rezeki kepadaku, berilah aku petunjuk, dan berilah aku kesehatan', step: 7, category: 'Duduk' },
  { id: 'tasyahud-awal', name: 'Tasyahud Awal', arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّهِ. السَّلاَمُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّهِ وَبَرَكَاتُهُ. السَّلاَمُ عَلَيْنَا وَعَلَى عِبَادِ اللّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللّهِ', latin: 'Attahiyyatul mubarakatush sholawaatuth thoyyibatu lillah. Assalamu\'alaika ayyuhan nabiyyu warahmatullahi wabarakatuh. Assalamu\'alaina wa\'ala\'ibadillahish shalihin. Asyhadu an laa ilaha illallah wa asyhadu anna muhammadarrasulullah', translation: 'Segala penghormatan, keberkahan, sholawat dan kebaikan hanya bagi Allah. Semoga salam sejahtera atasmu wahai Nabi, demikian pula rahmat Allah dan berkahnya. Semoga salam sejahtera untuk kami dan hamba-hamba Allah yang sholeh. Aku bersaksi bahwa tiada Tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah', step: 8, category: 'Duduk' },
  { id: 'tasyahud-akhir', name: 'Tasyahud Akhir', arabic: 'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اَللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', latin: 'Allahumma sholli \'ala muhammad wa\'ala ali muhammad, kama shollaita \'ala ibrahim wa\'ala ali ibrahim, innaka hamidum majid. Allahumma barik \'ala muhammad wa\'ala ali muhammad, kama barokta \'ala ibrahim wa\'ala ali ibrahim, innaka hamidum majid', translation: 'Ya Allah, limpahkanlah sholawat atas Muhammad dan keluarga Muhammad sebagaimana Engkau limpahkan sholawat atas Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Agung. Ya Allah, limpahkanlah berkah atas Muhammad dan keluarga Muhammad sebagaimana Engkau limpahkan berkah atas Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Agung', step: 9, category: 'Duduk' },
  { id: 'salam', name: 'Salam', arabic: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللّهِ', latin: 'Assalamu\'alaikum warahmatullah', translation: 'Semoga salam sejahtera dan rahmat Allah untuk kalian semua', step: 10, category: 'Salam' }
];

export function NiatPage() {
  // Group bacaan by category
  const bacaanByCategory = bacaanSholat.reduce((acc, bacaan) => {
    if (!acc[bacaan.category]) {
      acc[bacaan.category] = [];
    }
    acc[bacaan.category].push(bacaan);
    return acc;
  }, {} as Record<string, typeof bacaanSholat>);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 text-white px-6 pt-12 pb-8">
        <h1 className="mb-2">Panduan Sholat</h1>
        <p className="opacity-90">Niat & Bacaan Sholat 5 Waktu</p>
      </div>

      <div className="px-6 -mt-4">
        <Tabs defaultValue="niat" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="niat">Niat Sholat</TabsTrigger>
            <TabsTrigger value="bacaan">Bacaan Sholat</TabsTrigger>
          </TabsList>

          {/* Tab Niat Sholat */}
          <TabsContent value="niat" className="space-y-4 pb-6">
            {niatSholat.map((niat, index) => (
              <motion.div
                key={niat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-indigo-600 dark:text-indigo-400">{niat.name}</h2>
                      <Badge variant="secondary" className="mt-2">
                        {niat.rakaat} Rakaat
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl">
                      <p className="text-indigo-900 dark:text-indigo-100 text-center leading-loose" style={{ fontSize: '1.25rem' }}>
                        {niat.arabic}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-muted-foreground mb-1">Latin:</p>
                        <p className="text-foreground italic">{niat.latin}</p>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-muted-foreground mb-1">Artinya:</p>
                        <p className="text-foreground">{niat.translation}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          {/* Tab Bacaan Sholat */}
          <TabsContent value="bacaan" className="space-y-6 pb-6">
            {Object.entries(bacaanByCategory).map(([category, bacaans], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <div className="mb-3">
                  <Badge variant="outline" className="bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800">
                    {category}
                  </Badge>
                </div>
                
                <div className="space-y-4">
                  {bacaans.map((bacaan) => (
                    <Card key={bacaan.id} className="p-5 hover:shadow-lg transition-shadow">
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="size-7 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                            <span className="text-indigo-600 dark:text-indigo-400">{bacaan.step}</span>
                          </div>
                          <h3 className="text-indigo-600 dark:text-indigo-400">{bacaan.name}</h3>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl">
                          <p className="text-indigo-900 dark:text-indigo-100 text-right leading-loose" style={{ fontSize: '1.15rem' }}>
                            {bacaan.arabic}
                          </p>
                        </div>

                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-muted-foreground mb-1">Latin:</p>
                          <p className="text-foreground italic">{bacaan.latin}</p>
                        </div>

                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-muted-foreground mb-1">Artinya:</p>
                          <p className="text-foreground">{bacaan.translation}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}