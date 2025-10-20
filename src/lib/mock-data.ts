// Mock Data untuk Aplikasi Muslim Lifestyle

export const surahList = [
  { number: 1, name: 'Al-Fatihah', arabicName: 'الفاتحة', translation: 'Pembukaan', revelation: 'Makkah', ayahs: 7 },
  { number: 2, name: 'Al-Baqarah', arabicName: 'البقرة', translation: 'Sapi Betina', revelation: 'Madinah', ayahs: 286 },
  { number: 3, name: 'Ali \'Imran', arabicName: 'آل عمران', translation: 'Keluarga Imran', revelation: 'Madinah', ayahs: 200 },
  { number: 4, name: 'An-Nisa', arabicName: 'النساء', translation: 'Wanita', revelation: 'Madinah', ayahs: 176 },
  { number: 5, name: 'Al-Ma\'idah', arabicName: 'المائدة', translation: 'Hidangan', revelation: 'Madinah', ayahs: 120 },
  { number: 6, name: 'Al-An\'am', arabicName: 'الأنعام', translation: 'Hewan Ternak', revelation: 'Makkah', ayahs: 165 },
  { number: 7, name: 'Al-A\'raf', arabicName: 'الأعراف', translation: 'Tempat Tertinggi', revelation: 'Makkah', ayahs: 206 },
  { number: 18, name: 'Al-Kahf', arabicName: 'الكهف', translation: 'Gua', revelation: 'Makkah', ayahs: 110 },
  { number: 36, name: 'Yasin', arabicName: 'يس', translation: 'Yasin', revelation: 'Makkah', ayahs: 83 },
  { number: 55, name: 'Ar-Rahman', arabicName: 'الرحمن', translation: 'Yang Maha Pengasih', revelation: 'Madinah', ayahs: 78 },
  { number: 56, name: 'Al-Waqi\'ah', arabicName: 'الواقعة', translation: 'Hari Kiamat', revelation: 'Makkah', ayahs: 96 },
  { number: 67, name: 'Al-Mulk', arabicName: 'الملك', translation: 'Kerajaan', revelation: 'Makkah', ayahs: 30 },
  { number: 78, name: 'An-Naba', arabicName: 'النبإ', translation: 'Berita Besar', revelation: 'Makkah', ayahs: 40 },
  { number: 112, name: 'Al-Ikhlas', arabicName: 'الإخلاص', translation: 'Ikhlas', revelation: 'Makkah', ayahs: 4 },
  { number: 113, name: 'Al-Falaq', arabicName: 'الفلق', translation: 'Waktu Subuh', revelation: 'Makkah', ayahs: 5 },
  { number: 114, name: 'An-Nas', arabicName: 'الناس', translation: 'Manusia', revelation: 'Makkah', ayahs: 6 },
];

// Detail Surah Al-Fatihah
export const surahDetail: { [key: number]: any } = {
  1: {
    number: 1,
    name: 'Al-Fatihah',
    arabicName: 'الفاتحة',
    translation: 'Pembukaan',
    revelation: 'Makkah',
    ayahs: 7,
    description: 'Al-Fatihah adalah surah pertama dalam Al-Qur\'an yang terdiri dari 7 ayat. Surah ini termasuk golongan surah Makkiyah dan merupakan surah yang wajib dibaca dalam setiap rakaat sholat.',
    tafsir: 'Al-Fatihah berarti "Pembukaan" karena dengan surah inilah dibuka dan dimulainya Al-Qur\'an. Surah ini disebut juga Ummul Qur\'an (Induk Al-Qur\'an) karena memuat inti sari Al-Qur\'an.',
    verses: [
      {
        number: 1,
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        latin: 'Bismillāhir-raḥmānir-raḥīm',
        translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.'
      },
      {
        number: 2,
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        latin: 'Al-ḥamdu lillāhi rabbil-\'ālamīn',
        translation: 'Segala puji bagi Allah, Tuhan seluruh alam.'
      },
      {
        number: 3,
        arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
        latin: 'Ar-raḥmānir-raḥīm',
        translation: 'Yang Maha Pengasih, Maha Penyayang.'
      },
      {
        number: 4,
        arabic: 'مَالِكِ يَوْمِ الدِّينِ',
        latin: 'Māliki yaumid-dīn',
        translation: 'Pemilik hari pembalasan.'
      },
      {
        number: 5,
        arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        latin: 'Iyyāka na\'budu wa iyyāka nasta\'īn',
        translation: 'Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami mohon pertolongan.'
      },
      {
        number: 6,
        arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
        latin: 'Ihdinaṣ-ṣirāṭal-mustaqīm',
        translation: 'Tunjukilah kami jalan yang lurus.'
      },
      {
        number: 7,
        arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: 'Ṣirāṭal-lażīna an\'amta \'alaihim ghairil-maghḍūbi \'alaihim wa laḍ-ḍāllīn',
        translation: '(Yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat.'
      }
    ]
  }
};

export const doaHarian = [
  {
    id: 'doa-bangun-tidur',
    title: 'Doa Bangun Tidur',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    latin: 'Alhamdu lillahil-ladzi ahyana ba\'da ma amatana wa ilaihin-nusyur',
    translation: 'Segala puji bagi Allah yang telah menghidupkan kami sesudah kami mati (membangunkan dari tidur) dan hanya kepada-Nya kami dikembalikan',
    category: 'Pagi'
  },
  {
    id: 'doa-mau-tidur',
    title: 'Doa Mau Tidur',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    latin: 'Bismika Allahumma amuutu wa ahyaa',
    translation: 'Dengan nama-Mu ya Allah, aku mati dan aku hidup',
    category: 'Malam'
  },
  {
    id: 'doa-makan',
    title: 'Doa Sebelum Makan',
    arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
    latin: 'Bismillahi wa \'ala barakatillah',
    translation: 'Dengan nama Allah dan atas berkah Allah',
    category: 'Makan'
  },
  {
    id: 'doa-sesudah-makan',
    title: 'Doa Sesudah Makan',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    latin: 'Alhamdu lillahil-ladzi ath\'amana wa saqana wa ja\'alana muslimin',
    translation: 'Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami muslim',
    category: 'Makan'
  },
  {
    id: 'doa-keluar-rumah',
    title: 'Doa Keluar Rumah',
    arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
    latin: 'Bismillah, tawakkaltu \'alallah, la haula wa la quwwata illa billah',
    translation: 'Dengan nama Allah, aku bertawakal kepada Allah, tiada daya dan kekuatan kecuali dengan pertolongan Allah',
    category: 'Perjalanan'
  },
  {
    id: 'doa-masuk-rumah',
    title: 'Doa Masuk Rumah',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    latin: 'Bismillahi walajna, wa bismillahi kharajna, wa \'alallahi rabbina tawakkalna',
    translation: 'Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal',
    category: 'Perjalanan'
  },
  {
    id: 'doa-naik-kendaraan',
    title: 'Doa Naik Kendaraan',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    latin: 'Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun',
    translation: 'Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami',
    category: 'Perjalanan'
  },
  {
    id: 'doa-belajar',
    title: 'Doa Sebelum Belajar',
    arabic: 'رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا',
    latin: 'Rabbi zidni \'ilman warzuqni fahman',
    translation: 'Ya Allah, tambahkanlah kepadaku ilmu dan berikanlah aku pengertian',
    category: 'Belajar'
  },
];

export const asmaulHusna = [
  { number: 1, arabic: 'الرَّحْمَن', latin: 'Ar-Rahman', meaning: 'Yang Maha Pengasih' },
  { number: 2, arabic: 'الرَّحِيم', latin: 'Ar-Rahim', meaning: 'Yang Maha Penyayang' },
  { number: 3, arabic: 'الْمَلِك', latin: 'Al-Malik', meaning: 'Yang Maha Merajai' },
  { number: 4, arabic: 'الْقُدُّوس', latin: 'Al-Quddus', meaning: 'Yang Maha Suci' },
  { number: 5, arabic: 'السَّلاَم', latin: 'As-Salam', meaning: 'Yang Maha Memberi Kesejahteraan' },
  { number: 6, arabic: 'الْمُؤْمِن', latin: 'Al-Mu\'min', meaning: 'Yang Maha Memberi Keamanan' },
  { number: 7, arabic: 'الْمُهَيْمِن', latin: 'Al-Muhaimin', meaning: 'Yang Maha Pemelihara' },
  { number: 8, arabic: 'الْعَزِيز', latin: 'Al-Aziz', meaning: 'Yang Maha Perkasa' },
  { number: 9, arabic: 'الْجَبَّار', latin: 'Al-Jabbar', meaning: 'Yang Memiliki Mutlak Kegagahan' },
  { number: 10, arabic: 'الْمُتَكَبِّر', latin: 'Al-Mutakabbir', meaning: 'Yang Maha Megah' },
];

export const dhikrList = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللّهِ',
    latin: 'Subhanallah',
    translation: 'Maha Suci Allah',
    recommended: 33,
    time: 'Setelah Sholat'
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلّهِ',
    latin: 'Alhamdulillah',
    translation: 'Segala puji bagi Allah',
    recommended: 33,
    time: 'Setelah Sholat'
  },
  {
    id: 'allahuakbar',
    arabic: 'اللّهُ أَكْبَرُ',
    latin: 'Allahu Akbar',
    translation: 'Allah Maha Besar',
    recommended: 34,
    time: 'Setelah Sholat'
  },
  {
    id: 'laailahaillallah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
    latin: 'La ilaha illallah',
    translation: 'Tiada Tuhan selain Allah',
    recommended: 100,
    time: 'Kapan Saja'
  },
  {
    id: 'istighfar',
    arabic: 'أَسْتَغْفِرُ اللّهَ',
    latin: 'Astaghfirullah',
    translation: 'Aku memohon ampun kepada Allah',
    recommended: 100,
    time: 'Kapan Saja'
  },
];

export const prayerTimes = {
  date: '2025-10-17',
  hijri: '22 Rabiul Akhir 1447',
  city: 'Jakarta',
  country: 'Indonesia',
  times: {
    fajr: '04:32',
    sunrise: '05:47',
    dhuhr: '11:58',
    asr: '15:17',
    maghrib: '18:02',
    isha: '19:13'
  }
};

export const islamicEvents = [
  { date: '2025-03-01', hijriDate: '1 Ramadan 1447', title: 'Awal Ramadan', type: 'major' },
  { date: '2025-03-30', hijriDate: '1 Syawwal 1447', title: 'Idul Fitri', type: 'major' },
  { date: '2025-06-06', hijriDate: '10 Dzulhijjah 1447', title: 'Idul Adha', type: 'major' },
  { date: '2025-06-27', hijriDate: '1 Muharram 1448', title: 'Tahun Baru Islam', type: 'major' },
  { date: '2025-09-04', hijriDate: '12 Rabiul Awal 1448', title: 'Maulid Nabi Muhammad SAW', type: 'major' },
];

export const niatSholat = [
  {
    id: 'subuh',
    name: 'Subuh',
    arabic: 'أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: 'Ushalli fardha shubhi rok\'ataini mustaqbilal qiblati adaa-an lillaahi ta\'aala',
    translation: 'Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta\'ala',
    rakaat: 2
  },
  {
    id: 'dzuhur',
    name: 'Dzuhur',
    arabic: 'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: 'Ushalli fardha dhuhri arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala',
    translation: 'Aku berniat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta\'ala',
    rakaat: 4
  },
  {
    id: 'ashar',
    name: 'Ashar',
    arabic: 'أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: 'Ushalli fardha \'ashri arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala',
    translation: 'Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta\'ala',
    rakaat: 4
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    arabic: 'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلاَثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: 'Ushalli fardha maghribi tsalaatsa raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala',
    translation: 'Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta\'ala',
    rakaat: 3
  },
  {
    id: 'isya',
    name: 'Isya',
    arabic: 'أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: 'Ushalli fardha \'isyaa-i arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aala',
    translation: 'Aku berniat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta\'ala',
    rakaat: 4
  },
];

// Bacaan Sholat
export const bacaanSholat = [
  {
    id: 'takbiratul-ihram',
    name: 'Takbiratul Ihram',
    arabic: 'اللّهُ أَكْبَرُ',
    latin: 'Allahu Akbar',
    translation: 'Allah Maha Besar',
    step: 1,
    category: 'Berdiri'
  },
  {
    id: 'doa-iftitah',
    name: 'Doa Iftitah',
    arabic: 'اللّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلّهِ كَثِيرًا وَسُبْحَانَ اللّهِ بُكْرَةً وَأَصِيلاً. إِنِّى وَجَّهْتُ وَجْهِىَ لِلَّذِى فَطَرَ السَّمَاوَاتِ وَالأَرْ��َ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ',
    latin: 'Allahu akbar kabira, walhamdulillahi katsira, wasubhanallahi bukratan wa-ashila. Inni wajjahtu wajhiya lilladzii fathara assamawati wal ardha hanifan wa ma ana min al-musyrikin',
    translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah pada waktu pagi dan petang. Sesungguhnya aku hadapkan wajahku kepada Allah yang menciptakan langit dan bumi dengan penuh keikhlasan dan aku bukanlah dari golongan orang-orang musyrik',
    step: 2,
    category: 'Berdiri'
  },
  {
    id: 'al-fatihah',
    name: 'Surah Al-Fatihah',
    arabic: 'بِسْمِ اللّهِ الرَّحْمنِ الرَّحِيمِ. الْحَمْدُ للّهِ رَبِّ الْعَالَمِينَ. الرَّحْمنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وإِيَّاكَ نَسْتَعِينُ. اهدِنَا الصِّرَاطَ المُستَقِيمَ. صِرَاطَ الَّذِينَ أَنعَمتَ عَلَيهِمْ غَيرِ المَغضُوبِ عَلَيهِمْ وَلاَ الضَّالِّينَ',
    latin: 'Bismillahir rahmanir rahim. Alhamdulillahi rabbil alamin. Ar-rahmanir rahim. Maliki yaumid din. Iyyaka na\'budu wa iyyaka nasta\'in. Ihdinas shiratal mustaqim. Shiratalladzina an\'amta alaihim ghairil maghdubi alaihim waladdallin',
    translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam. Yang Maha Pengasih, Maha Penyayang. Pemilik hari pembalasan. Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami mohon pertolongan. Tunjukilah kami jalan yang lurus. (Yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat',
    step: 3,
    category: 'Berdiri'
  },
  {
    id: 'ruku',
    name: 'Bacaan Ruku',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ',
    latin: 'Subhana rabbiyal adzim wabihamdih',
    translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya',
    step: 4,
    category: 'Ruku'
  },
  {
    id: 'iktidal',
    name: 'Bacaan I\'tidal',
    arabic: 'سَمِعَ اللّهُ لِمَنْ حَمِدَهُ. رَبَّنَا لَكَ الْحَمْدُ',
    latin: 'Sami\'allahu liman hamidah. Rabbana lakal hamdu',
    translation: 'Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji',
    step: 5,
    category: 'I\'tidal'
  },
  {
    id: 'sujud',
    name: 'Bacaan Sujud',
    arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ',
    latin: 'Subhana rabbiyal a\'la wabihamdih',
    translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya',
    step: 6,
    category: 'Sujud'
  },
  {
    id: 'duduk-antara-sujud',
    name: 'Duduk di Antara Dua Sujud',
    arabic: 'رَبِّ اغْفِرْلِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي',
    latin: 'Rabbighfirli warhamni wajburni warfa\'ni warzuqni wahdini wa\'afini',
    translation: 'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah aku, tinggikanlah aku, berilah rezeki kepadaku, berilah aku petunjuk, dan berilah aku kesehatan',
    step: 7,
    category: 'Duduk'
  },
  {
    id: 'tasyahud-awal',
    name: 'Tasyahud Awal',
    arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّهِ. السَّلاَمُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّهِ وَبَرَكَاتُهُ. السَّلاَمُ عَلَيْنَا وَعَلَى عِبَادِ اللّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللّهِ',
    latin: 'Attahiyyatul mubarakatush sholawaatuth thoyyibatu lillah. Assalamu\'alaika ayyuhan nabiyyu warahmatullahi wabarakatuh. Assalamu\'alaina wa\'ala\'ibadillahish shalihin. Asyhadu an laa ilaha illallah wa asyhadu anna muhammadarrasulullah',
    translation: 'Segala penghormatan, keberkahan, sholawat dan kebaikan hanya bagi Allah. Semoga salam sejahtera atasmu wahai Nabi, demikian pula rahmat Allah dan berkahnya. Semoga salam sejahtera untuk kami dan hamba-hamba Allah yang sholeh. Aku bersaksi bahwa tiada Tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah',
    step: 8,
    category: 'Duduk'
  },
  {
    id: 'tasyahud-akhir',
    name: 'Tasyahud Akhir',
    arabic: 'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اَللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    latin: 'Allahumma sholli \'ala muhammad wa\'ala ali muhammad, kama shollaita \'ala ibrahim wa\'ala ali ibrahim, innaka hamidum majid. Allahumma barik \'ala muhammad wa\'ala ali muhammad, kama barokta \'ala ibrahim wa\'ala ali ibrahim, innaka hamidum majid',
    translation: 'Ya Allah, limpahkanlah sholawat atas Muhammad dan keluarga Muhammad sebagaimana Engkau limpahkan sholawat atas Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Agung. Ya Allah, limpahkanlah berkah atas Muhammad dan keluarga Muhammad sebagaimana Engkau limpahkan berkah atas Ibrahim dan keluarga Ibrahim. Sesungguhnya Engkau Maha Terpuji lagi Maha Agung',
    step: 9,
    category: 'Duduk'
  },
  {
    id: 'salam',
    name: 'Salam',
    arabic: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللّهِ',
    latin: 'Assalamu\'alaikum warahmatullah',
    translation: 'Semoga salam sejahtera dan rahmat Allah untuk kalian semua',
    step: 10,
    category: 'Salam'
  }
];

// Daftar lokasi Indonesia (Mock Data)
export const indonesiaCities = [
  { id: 1, name: 'Jakarta', province: 'DKI Jakarta', lat: -6.2088, lon: 106.8456 },
  { id: 2, name: 'Surabaya', province: 'Jawa Timur', lat: -7.2575, lon: 112.7521 },
  { id: 3, name: 'Bandung', province: 'Jawa Barat', lat: -6.9175, lon: 107.6191 },
  { id: 4, name: 'Medan', province: 'Sumatera Utara', lat: 3.5952, lon: 98.6722 },
  { id: 5, name: 'Semarang', province: 'Jawa Tengah', lat: -6.9932, lon: 110.4203 },
  { id: 6, name: 'Makassar', province: 'Sulawesi Selatan', lat: -5.1477, lon: 119.4327 },
  { id: 7, name: 'Palembang', province: 'Sumatera Selatan', lat: -2.9761, lon: 104.7754 },
  { id: 8, name: 'Tangerang', province: 'Banten', lat: -6.1783, lon: 106.6319 },
  { id: 9, name: 'Depok', province: 'Jawa Barat', lat: -6.4025, lon: 106.7942 },
  { id: 10, name: 'Bekasi', province: 'Jawa Barat', lat: -6.2383, lon: 106.9756 },
  { id: 11, name: 'Yogyakarta', province: 'DI Yogyakarta', lat: -7.7956, lon: 110.3695 },
  { id: 12, name: 'Malang', province: 'Jawa Timur', lat: -7.9797, lon: 112.6304 },
  { id: 13, name: 'Balikpapan', province: 'Kalimantan Timur', lat: -1.2379, lon: 116.8529 },
  { id: 14, name: 'Denpasar', province: 'Bali', lat: -8.6705, lon: 115.2126 },
  { id: 15, name: 'Samarinda', province: 'Kalimantan Timur', lat: -0.5022, lon: 117.1536 },
  { id: 16, name: 'Banjarmasin', province: 'Kalimantan Selatan', lat: -3.3194, lon: 114.5900 },
  { id: 17, name: 'Pekanbaru', province: 'Riau', lat: 0.5071, lon: 101.4478 },
  { id: 18, name: 'Padang', province: 'Sumatera Barat', lat: -0.9471, lon: 100.4172 },
  { id: 19, name: 'Bogor', province: 'Jawa Barat', lat: -6.5950, lon: 106.8166 },
  { id: 20, name: 'Batam', province: 'Kepulauan Riau', lat: 1.0456, lon: 104.0305 },
];