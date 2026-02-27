export interface SholatStep {
  id: number;
  title: string;
  subtitle: string;
  arabic: string;
  latin: string;
  translation: string;
  image: string;
}

export interface SholatGuide {
  id: string;
  title: string;
  type: 'Fardu' | 'Sunnah' | 'Jenazah';
  rakaat: number;
  description?: string;
  niat: {
    arabic: string;
    latin: string;
    translation: string;
  };
  steps: SholatStep[];
  rakaatNotes?: string[];
}

// ============================================================
// TEMPLATE LANGKAH-LANGKAH SHOLAT (reusable)
// ============================================================

/** Standard 11-step 2-rakaat prayer (no Qunut, no Tahiyat Awal) */
const STEPS_2_RAKAAT = [
  { id: 1, title: 'Takbiratul Ihram', subtitle: 'Niat dan mengangkat tangan', arabic: 'اللهُ أَكْبَرُ', latin: '"Allahu Akbar"', translation: 'Allah Maha Besar.', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 2, title: 'Doa Iftitah', subtitle: 'Berdiri tegak bersedekap', arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا', latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa..."', translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang.', image: '/images/prayers/bersedekap.png' },
  { id: 3, title: 'Al-Fatihah', subtitle: 'Membaca surah wajib setiap rakaat', arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...', latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin..."', translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam...', image: '/images/prayers/bersedekap.png' },
  { id: 4, title: 'Surat Pendek', subtitle: 'Membaca salah satu surah Al-Qur\'an', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', latin: '"Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad." (Contoh: Al-Ikhlas)', translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia.', image: '/images/prayers/bersedekap.png' },
  { id: 5, title: 'Rukuk', subtitle: 'Membungkukkan badan dengan rata', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (3x)', translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.', image: '/images/prayers/rukuk.png' },
  { id: 6, title: 'I\'tidal', subtitle: 'Bangun dari rukuk berdiri tegak', arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ، رَبَّنَا لَكَ الْحَمْدُ', latin: '"Sami\'allaahu liman hamidah. Rabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi..."', translation: 'Allah maha mendengar terhadap orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji sepenuh langit dan bumi...', image: '/images/prayers/itidal.png' },
  { id: 7, title: 'Sujud Pertama', subtitle: 'Menyungkurkan diri ke lantai', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (3x)', translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.', image: '/images/prayers/sujud.png' },
  { id: 8, title: 'Duduk di Antara Dua Sujud', subtitle: 'Duduk iftirasy antara dua sujud', arabic: 'رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي', latin: '"Rabbighfirlii warhamnii wajburnii warfa\'nii warzuqnii wahdinii wa\'aafinii."', translation: 'Ya Tuhanku, ampunilah aku, sayangilah aku, cukupilah aku, angkatlah derajatku, berilah aku rezeki, tunjukilah aku, dan sehatkanlah aku.', image: '/images/prayers/duduk-iftirasy.png' },
  { id: 9, title: 'Sujud Kedua', subtitle: 'Sujud kedua seperti sujud pertama', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (3x)', translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.', image: '/images/prayers/sujud.png' },
  { id: 10, title: 'Tahiyat Akhir', subtitle: 'Duduk tawarruk membaca tasyahud', arabic: 'التَّحيَّاتُ المُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلاَمُ عَلَيْكَ أَيُّهَا النَّبِيُّ...', latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu..."', translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan tercurah atasmu, wahai Nabi...', image: '/images/prayers/duduk-tawarruk.png' },
  { id: 11, title: 'Salam', subtitle: 'Menoleh ke kanan dan ke kiri', arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan, lalu ke kiri)', translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.', image: '/images/prayers/salam-kanan.png' },
];

/** Witir 3 rakaat: 2+1 dengan Qunut di rakaat ke-3 */
const STEPS_WITIR_3 = [
  { id: 1, title: 'Takbiratul Ihram (2 Rakaat)', subtitle: 'Niat dan mengangkat tangan untuk 2 rakaat pertama', arabic: 'اللهُ أَكْبَرُ', latin: '"Allahu Akbar"', translation: 'Allah Maha Besar. (2 rakaat pertama dikerjakan seperti sholat sunnah biasa, diakhiri salam)', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 2, title: 'Al-Fatihah & Surat', subtitle: 'Rakaat 1: dianjurkan Surat Al-A\'la', arabic: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى', latin: '"Sabbihis-ma rabbikal-a\'laa..." (Surat Al-A\'la dianjurkan di rakaat 1)', translation: 'Sucikanlah nama Tuhanmu Yang Maha Tinggi... (Surat Al-A\'la)', image: '/images/prayers/bersedekap.png' },
  { id: 3, title: 'Rukuk, I\'tidal, Sujud', subtitle: 'Gerakan standar 2 rakaat pertama', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Rukuk) ... "Subhaana rabbiyal a\'laa wa bihamdih." (Sujud)', translation: 'Kerjakan 2 rakaat pertama seperti sholat sunnah biasa, rakaat ke-2 dianjurkan membaca Surat Al-Kafirun.', image: '/images/prayers/rukuk.png' },
  { id: 4, title: 'Salam Setelah 2 Rakaat', subtitle: 'Salam mengakhiri 2 rakaat pertama', arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', latin: '"Assalaamu \'alaikum wa rahmatullaah."', translation: 'Salam mengakhiri 2 rakaat pertama. Kemudian berdiri lagi untuk rakaat ke-3 (Witir).', image: '/images/prayers/salam-kanan.png' },
  { id: 5, title: 'Takbiratul Ihram (Rakaat Witir)', subtitle: 'Niat untuk rakaat ke-3 (Witir)', arabic: 'اللهُ أَكْبَرُ', latin: '"Allahu Akbar" - Niat: "Ushalli sunnatal witri rak\'atan lillaahi ta\'aalaa"', translation: 'Allah Maha Besar. Niat sholat Witir 1 rakaat karena Allah Ta\'ala.', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 6, title: 'Al-Fatihah & Surat Pendek', subtitle: 'Rakaat Witir: dianjurkan Al-Ikhlas, Al-Falaq, An-Nas', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ...', latin: '"Qul huwallahu ahad..." (Al-Ikhlas) + Al-Falaq + An-Nas dianjurkan di rakaat Witir', translation: 'Membaca Al-Fatihah lalu surat pendek. Dianjurkan membaca Al-Ikhlas, Al-Falaq, dan An-Nas.', image: '/images/prayers/bersedekap.png' },
  { id: 7, title: 'Doa Qunut Witir', subtitle: 'Dibaca setelah I\'tidal sebelum sujud', arabic: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ', latin: '"Allaahummahdini fiiman hadayt, wa \'aafinii fiiman \'aafayt, wa tawallaniy fiiman tawallayt, wa baarik liy fiimaa a\'thayt, wa qiniy syarra maa qadhaayt..."', translation: 'Ya Allah, tunjukilah aku di antara orang-orang yang telah Engkau beri petunjuk. Berilah aku keselamatan di antara orang yang Engkau selamatkan. Pimpinlah aku bersama orang yang Engkau pimpin. Berkahilah apa yang telah Engkau berikan kepadaku. Lindungilah aku dari keburukan yang telah Engkau tetapkan.', image: '/images/prayers/itidal.png' },
  { id: 8, title: 'Sujud & Tahiyat Akhir', subtitle: 'Setelah Qunut, lanjutkan sujud dan tahiyat', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Sujud) ... lanjutkan Tahiyat Akhir', translation: 'Sujud seperti biasa, lalu duduk Tahiyat Akhir.', image: '/images/prayers/sujud.png' },
  { id: 9, title: 'Salam', subtitle: 'Mengakhiri sholat Witir', arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)', translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.', image: '/images/prayers/salam-kanan.png' },
];

/** Sholat Gerhana: 2 rakaat, masing-masing dengan 2x rukuk */
const STEPS_GERHANA = [
  { id: 1, title: 'Takbiratul Ihram', subtitle: 'Niat dan mengangkat tangan', arabic: 'اللهُ أَكْبَرُ', latin: '"Allahu Akbar"', translation: 'Allah Maha Besar.', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 2, title: 'Doa Iftitah & Al-Fatihah', subtitle: 'Rakaat 1: Berdiri pertama', arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...', latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin..."', translation: 'Membaca Iftitah lalu Al-Fatihah, dilanjutkan surat panjang (dianjurkan Al-Baqarah atau surat panjang lainnya).', image: '/images/prayers/bersedekap.png' },
  { id: 3, title: 'Rukuk Pertama (Rakaat 1)', subtitle: 'Diperpanjang setara ~100 ayat Al-Baqarah', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Diperpanjang)', translation: 'Maha Suci Tuhanku Yang Maha Agung. Rukuk diperpanjang karena ini adalah sholat gerhana.', image: '/images/prayers/rukuk.png' },
  { id: 4, title: 'I\'tidal & Berdiri Kembali', subtitle: 'Setelah I\'tidal, baca Al-Fatihah lagi (berdiri ke-2)', arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ، رَبَّنَا لَكَ الْحَمْدُ', latin: '"Sami\'allaahu liman hamidah, rabbanaa lakal hamd..." — Lalu baca Al-Fatihah + surat (lebih pendek dari sebelumnya)', translation: 'Bangkit dari rukuk, I\'tidal, lalu berdiri tegak kembali dan membaca Al-Fatihah + surat pendek (satu keistimewaan sholat gerhana).', image: '/images/prayers/itidal.png' },
  { id: 5, title: 'Rukuk Kedua (Rakaat 1)', subtitle: 'Lebih pendek dari rukuk pertama', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Diperpanjang, ~80 ayat)', translation: 'Rukuk kedua di rakaat pertama, lebih pendek dari rukuk pertama.', image: '/images/prayers/rukuk.png' },
  { id: 6, title: 'I\'tidal, Sujud, Duduk, Sujud (Rakaat 1)', subtitle: 'Selesaikan rakaat pertama seperti biasa', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Sujud)', translation: 'I\'tidal, sujud pertama, duduk di antara dua sujud, kemudian sujud kedua. Semua diperpanjang.', image: '/images/prayers/sujud.png' },
  { id: 7, title: 'Rakaat Kedua: Berdiri 1 & Rukuk 1', subtitle: 'Sama seperti rakaat pertama namun lebih pendek', arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...', latin: '"Bismillaahir rahmaanir rahiim..." — Al-Fatihah + surat, lalu Rukuk (lebih pendek dari rakaat 1)', translation: 'Rakaat kedua: berdiri pertama membaca Al-Fatihah + surat (lebih pendek dari rakaat 1), lalu rukuk.', image: '/images/prayers/bersedekap.png' },
  { id: 8, title: 'Berdiri ke-2 & Rukuk ke-2 (Rakaat 2)', subtitle: 'I\'tidal lalu berdiri baca Al-Fatihah + surat, rukuk', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Rukuk ke-2 rakaat ke-2)', translation: 'I\'tidal, berdiri kembali membaca Al-Fatihah + surat lebih pendek, lalu rukuk kedua yang lebih pendek.', image: '/images/prayers/rukuk.png' },
  { id: 9, title: 'I\'tidal, Sujud, Tahiyat Akhir', subtitle: 'Selesaikan rakaat kedua', arabic: 'التَّحيَّاتُ المُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ...', latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah..."', translation: 'I\'tidal, sujud 1, duduk antara dua sujud, sujud 2, lalu Tahiyat Akhir.', image: '/images/prayers/duduk-tawarruk.png' },
  { id: 10, title: 'Salam', subtitle: 'Mengakhiri sholat gerhana', arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)', translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu. Setelah sholat disunnahkan khutbah.', image: '/images/prayers/salam-kanan.png' },
];

/** Sholat Ied (Idul Fitri / Idul Adha): 2 rakaat + takbir tambahan */
const STEPS_IED = [
  { id: 1, title: 'Takbiratul Ihram', subtitle: 'Niat dan mengangkat tangan', arabic: 'اللهُ أَكْبَرُ', latin: '"Allahu Akbar"', translation: 'Allah Maha Besar. Niat dalam hati untuk sholat Ied.', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 2, title: 'Doa Iftitah', subtitle: 'Berdiri tegak bersedekap', arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا', latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa wa subhaanallaahi bukratan wa\'ashiilaa..."', translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah yang banyak, Maha Suci Allah di waktu pagi dan petang.', image: '/images/prayers/bersedekap.png' },
  { id: 3, title: '7 Takbir Tambahan (Rakaat 1)', subtitle: 'Setelah iftitah, sebelum Al-Fatihah', arabic: 'اللهُ أَكْبَرُ اللهُ أَكْبَرُ اللهُ أَكْبَرُ... (7x)', latin: '"Allahu Akbar" × 7 — Di antara takbir: "Subhanallaah walhamdulillaah walaa ilaaha illallaah wallaahu akbar"', translation: 'Takbir sebanyak 7 kali setelah doa iftitah dan sebelum membaca Al-Fatihah. Di antara setiap takbir, membaca tasbih.', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 4, title: 'Al-Fatihah & Surat Pendek', subtitle: 'Rakaat 1: dianjurkan Surat Qaf atau Al-A\'la', arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...', latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin..."', translation: 'Al-Fatihah + surat. Dianjurkan membaca Surat Qaf atau Al-A\'la pada rakaat pertama.', image: '/images/prayers/bersedekap.png' },
  { id: 5, title: 'Rukuk, I\'tidal, Sujud (Rakaat 1)', subtitle: 'Gerakan standar seperti sholat biasa', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Rukuk) ... "Subhaana rabbiyal a\'laa wa bihamdih." (Sujud)', translation: 'Rukuk, I\'tidal, Sujud pertama, Duduk antara dua sujud, Sujud kedua — seperti sholat biasa.', image: '/images/prayers/rukuk.png' },
  { id: 6, title: '5 Takbir Tambahan (Rakaat 2)', subtitle: 'Setelah berdiri untuk rakaat ke-2, sebelum Al-Fatihah', arabic: 'اللهُ أَكْبَرُ اللهُ أَكْبَرُ اللهُ أَكْبَرُ... (5x)', latin: '"Allahu Akbar" × 5 — Di antara takbir: "Subhanallaah walhamdulillaah walaa ilaaha illallaah wallaahu akbar"', translation: 'Setelah berdiri untuk rakaat ke-2, bertakbir 5 kali (sebelum Al-Fatihah). Di antara setiap takbir membaca tasbih.', image: '/images/prayers/takbiratul-ihram.png' },
  { id: 7, title: 'Al-Fatihah & Surat Pendek (Rakaat 2)', subtitle: 'Dianjurkan Surat Al-Ghasyiyah atau Al-Qamar', arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...', latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin..."', translation: 'Al-Fatihah + surat. Dianjurkan membaca Surat Al-Ghasyiyah atau Al-Qamar pada rakaat kedua.', image: '/images/prayers/bersedekap.png' },
  { id: 8, title: 'Rukuk, I\'tidal, Sujud (Rakaat 2)', subtitle: 'Gerakan standar rakaat ke-2', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Rukuk) ... "Subhaana rabbiyal a\'laa wa bihamdih." (Sujud)', translation: 'Rukuk, I\'tidal, Sujud pertama, Duduk antara dua sujud, Sujud kedua.', image: '/images/prayers/rukuk.png' },
  { id: 9, title: 'Tahiyat Akhir', subtitle: 'Duduk tawarruk membaca tasyahud', arabic: 'التَّحيَّاتُ المُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ...', latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah..."', translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Membaca tasyahud akhir lengkap.', image: '/images/prayers/duduk-tawarruk.png' },
  { id: 10, title: 'Salam', subtitle: 'Mengakhiri sholat Ied', arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)', translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu. Setelah sholat, mendengarkan khutbah Ied.', image: '/images/prayers/salam-kanan.png' },
];

// ============================================================
// TEMPLATE CATATAN PER RAKAAT
// ============================================================

/** Subuh 2 rakaat + Qunut */
const NOTES_SUBUH: string[] = [
  '🔁 Rakaat 1: Lakukan semua langkah (Takbiratul Ihram → I\'tidal → Sujud 2×)',
  '⭐ Rakaat 2 — setelah I\'tidal (sebelum sujud): Baca Doa Qunut',
  '🏁 Rakaat 2 (akhir): Tasyahud Akhir + Shalawat Nabi + Doa, kemudian Salam ke kanan dan kiri',
];

/** Sholat 2 rakaat standar (Rawatib, Dhuha, Tahajjud, dll.) */
const NOTES_2_RAKAAT: string[] = [
  '🔁 Rakaat 1: Lakukan semua langkah (Takbiratul Ihram → Sujud Kedua)',
  '🏁 Rakaat 2 (akhir): Tasyahud Akhir + Shalawat Nabi, kemudian Salam ke kanan dan kiri',
];

/** Maghrib 3 rakaat */
const NOTES_3_RAKAAT: string[] = [
  '🔁 Rakaat 1 & 2: Lakukan semua langkah (Takbir → Sujud Kedua)',
  '📿 Rakaat 2 (sebelum berdiri): Tambahkan Tasyahud Awal — duduk iftirasy, baca At-Tahiyyat s/d Asyhadu Anna Muhammadar Rasulullah',
  '🔁 Rakaat 3: Ulangi gerakan yang sama (tanpa Doa Iftitah)',
  '🏁 Rakaat 3 (akhir): Tasyahud Akhir + Shalawat Nabi + Doa, kemudian Salam ke kanan dan kiri',
];

/** Dzuhur/Ashar/Isya 4 rakaat */
const NOTES_4_RAKAAT: string[] = [
  '🔁 Rakaat 1 & 2: Lakukan semua langkah (Takbir → Sujud Kedua)',
  '📿 Rakaat 2 (sebelum berdiri): Tambahkan Tasyahud Awal — duduk iftirasy, baca At-Tahiyyat s/d Asyhadu Anna Muhammadar Rasulullah',
  '🔁 Rakaat 3 & 4: Ulangi gerakan yang sama (tanpa Doa Iftitah)',
  '🏁 Rakaat 4 (akhir): Tasyahud Akhir + Shalawat Nabi + Doa, kemudian Salam ke kanan dan kiri',
];

/** Witir 3 rakaat */
const NOTES_WITIR_3: string[] = [
  '✅ Opsi 1 — 2+1: Kerjakan 2 rakaat lalu Salam. Kemudian berdiri 1 rakaat: Al-Fatihah + Al-Ikhlas → I\'tidal → Qunut → Sujud → Tasyahud Akhir → Salam.',
  '✅ Opsi 2 — 3 sekaligus: Kerjakan 3 rakaat tanpa salam di tengah. Rakaat 2: Tasyahud Awal (tanpa salam). Rakaat 3: setelah I\'tidal baca Qunut → Sujud → Tasyahud Akhir → Salam.',
];

/** Tarawih 8/20 rakaat */
const NOTES_TARAWIH: string[] = [
  '🔁 Dikerjakan 2 rakaat salam demi salam (setiap 2 rakaat = 1 sesi)',
  '📿 Setiap 2 rakaat: lakukan semua langkah di atas + Tasyahud Akhir + Salam',
  '🔢 Ulangi 4× (8 rakaat) atau 10× (20 rakaat) sesuai kemampuan',
  '🏁 Tutup dengan Sholat Witir (1 atau 3 rakaat) di akhir',
];

/** Gerhana (2× rukuk per rakaat) */
const NOTES_GERHANA: string[] = [
  '⚠️ Sholat ini memiliki 2× Rukuk per rakaat (berbeda dari sholat biasa)',
  '🔁 Rakaat 1: Takbir → Al-Fatihah → Rukuk panjang → Berdiri & Al-Fatihah lagi → Rukuk kedua → I\'tidal → Sujud 2× → Duduk',
  '🔁 Rakaat 2: Ulangi pola yang sama seperti rakaat 1',
  '🏁 Rakaat 2 (akhir): Tasyahud Akhir + Salam. Dilanjutkan 2 khutbah oleh imam.',
];

/** Idul Fitri & Idul Adha (takbir tambahan) */
const NOTES_IED: string[] = [
  '🔁 Rakaat 1: Takbiratul Ihram → 7× Takbir Tambahan (angkat tangan, baca tasbih) → Al-Fatihah + Surat → Rukuk → I\'tidal → Sujud 2× → Duduk',
  '🔁 Rakaat 2: Berdiri → 5× Takbir Tambahan → Al-Fatihah + Surat → Rukuk → I\'tidal → Sujud 2× → Tasyahud Akhir → Salam',
  '📢 Setelah salam: Imam menyampaikan 2 khutbah Ied. Makmum dianjurkan mendengarkan.',
];

export const SHOLAT_LIST: SholatGuide[] = [
  {
    id: 'subuh',
    title: 'Sholat Subuh',
    type: 'Fardu',
    rakaat: 2,
    description: 'Sholat fardu 2 rakaat yang dikerjakan sejak terbit fajar shadiq hingga sebelum terbit matahari. Termasuk sholat yang paling utama karena disaksikan oleh malaikat malam dan pagi. Dilengkapi dengan doa Qunut pada rakaat kedua.',
    niat: {
      arabic: 'أُصَلِّى فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
      latin: '"Ushalli fardhas subhi rak\'ataini mustaqbilal qiblati adaa\'an lillaahi ta\'aala."',
      translation: 'Aku niat melakukan sholat fardu subuh dua rakaat, sambil menghadap qiblat, saat ini, karena Allah ta\'ala.',
    },
    rakaatNotes: NOTES_SUBUH,
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Doa Qunut (Khusus Subuh)',
        subtitle: 'Dibaca saat I\'tidal rakaat kedua sebelum sujud',
        arabic: 'اَللّهُمَّ اهْدِنِىْ فِيْمَنْ هَدَيْتَ وَعَافِنِى فِيْمَنْ عَافَيْتَ وَتَوَلَّنِىْ فِيْمَنْ تَوَلَّيْتَ وَبَارِكْ لِىْ فِيْمَا اَعْطَيْتَ وَقِنِيْ شَرَّمَا قَضَيْتَ فَاِنَّكَ تَقْضِىْ وَلاَ يُقْضٰى عَلَيْكَ وَاِ نَّهُ لاَ يَذِلُّ مَنْ وَالَيْتَ وَلاَ يَعِزُّ مَنْ عَادَيْتَ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ وَاَسْتَغْفِرُكَ وَاَتُوْبُ اِلَيْكَ وَصَلَّى اللهُ عَلَى سَيِّدَنَا مُحَمَّدٍ النَّبِيِّ اْلاُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ',
        latin: '"Allahummahdiinii fiiman hadait, wa \'aafinii fiiman \'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiimaa a\'thait, wa qinii syarra maa qadhait. Fa innaka taqdhii wa laa yuqdhaa \'alaik. Wa innahu laa yadzillu man waalait, wa laa ya\'izzu man \'aadait. Tabaarakta rabbanaa wa ta\'aalait. Fa lakal hamdu \'alaa maa qadhait. Wa astaghfiruka wa atuubu ilaik. Wa shallallahu \'alaa sayyidinaa Muhammadinin-nabiyyil ummiyyi wa \'alaa aalihii wa shahbihii wa sallam."',
        translation: 'Ya Allah, berilah aku petunjuk seperti orang-orang yang telah Engkau beri petunjuk. Berilah aku kesehatan seperti orang-orang yang telah Engkau beri kesehatan. Pimpinlah aku bersama-sama orang-orang yang telah Engkau pimpin. Berkatilah aku pada semua karunia yang telah Engkau berikan. Peliharalah aku dari kejahatan kepastian-Mu. Sesungguhnya Engkau-lah yang menentukan dan tidak ada yang menghukum atas-Mu. Sesungguhnya tidaklah akan hina orang-orang yang telah Engkau beri kekuasaan. Dan tidaklah akan mulia siapa yang Engkau musuhi. Maha Berkat Engkau, wahai Tuhan kami dan Maha Tinggi Engkau. Segala puji bagi Engkau atas yang Engkau pastikan. Aku senantiasa mohon ampun kepada-Mu dan bertaubat kepada-Mu. Semoga Allah memberikan rahmat dan salam kepada junjungan kita Nabi Muhammad, keluarga dan sahabatnya.',
        image: '/images/prayers/qunut.png',
      },
      {
        id: 11,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 12,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  // We'll add others later as needed, minimal representation for now
  {
    id: 'dzuhur',
    title: 'Sholat Dzuhur',
    type: 'Fardu',
    rakaat: 4,
    description: 'Sholat fardu 4 rakaat yang dikerjakan setelah matahari tergelincir ke barat (zawal) hingga bayangan benda sama panjang dengan bendanya. Waktunya sekitar pukul 12.00 siang. Merupakan sholat pertama yang diwajibkan kepada Nabi Muhammad SAW.',
    niat: {
      arabic: 'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى',
      latin: '"Ushalli fardhadz dzuhri arba\'a raka\'aatin mustaqbilal qiblati adaa\'an lillaahi ta\'aala."',
      translation: 'Aku berniat salat fardu Zuhur empat rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: [
      '🔁 Rakaat 1 & 2: Lakukan semua langkah di atas (Takbir → Sujud Kedua)',
      '📿 Rakaat 2 (sebelum berdiri): Tambahkan Tasyahud Awal — duduk iftirasy membaca At-Tahiyyat hingga Asyhadu Anna Muhammadar Rasulullah',
      '🔁 Rakaat 3 & 4: Ulangi gerakan yang sama seperti Rakaat 1 (tanpa Doa Iftitah)',
      '🏁 Rakaat 4 (akhir): Tambahkan Shalawat Nabi setelah Tasyahud Akhir, lalu Doa sebelum Salam, kemudian Salam ke kanan dan kiri',
    ],
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Tasyahud/Tahiyat Awal',
        subtitle: 'Duduk iftirasy di rakaat kedua',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 11,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir (keempat)',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 12,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  {
    id: 'ashar',
    title: 'Sholat Ashar',
    type: 'Fardu',
    rakaat: 4,
    description: 'Sholat fardu 4 rakaat yang dikerjakan saat bayangan benda melebihi panjang bendanya hingga matahari terbenam. Waktunya sekitar pukul 15.00. Disebut sebagai "sholat wustha" (sholat pertengahan) yang sangat ditekankan dalam Al-Quran (QS. Al-Baqarah: 238).',
    niat: {
      arabic: 'أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى',
      latin: '"Ushalli fardhal \'ashri arba\'a raka\'aatin mustaqbilal qiblati adaa\'an lillaahi ta\'aala."',
      translation: 'Aku berniat salat fardu Asar empat rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_4_RAKAAT,
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Tasyahud/Tahiyat Awal',
        subtitle: 'Duduk iftirasy di rakaat kedua',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 11,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir (keempat)',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 12,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  {
    id: 'maghrib',
    title: 'Sholat Maghrib',
    type: 'Fardu',
    rakaat: 3,
    description: 'Sholat fardu 3 rakaat yang dikerjakan setelah matahari terbenam hingga mega merah (syafaq ahmar) hilang. Waktunya singkat, sekitar 1,5 jam setelah matahari terbenam. Menjadi batas pergantian dari siang ke malam dalam hitungan Islam.',
    niat: {
      arabic: 'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى',
      latin: '"Ushalli fardhal maghribi tsalaatsa raka\'aatin mustaqbilal qiblati adaa\'an lillaahi ta\'aala."',
      translation: 'Aku berniat salat fardu Magrib tiga rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_3_RAKAAT,
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Tasyahud/Tahiyat Awal',
        subtitle: 'Duduk iftirasy di rakaat kedua',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 11,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir (ketiga)',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 12,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  {
    id: 'isya',
    title: 'Sholat Isya',
    type: 'Fardu',
    rakaat: 4,
    description: 'Sholat fardu 4 rakaat yang dikerjakan setelah hilangnya mega merah hingga terbit fajar shadiq. Waktunya mulai sekitar pukul 19.30 hingga sebelum Subuh. Waktu terbaik mengerjakan sholat Isya adalah sebelum tidur, dan tidak boleh diakhirkan lebih dari tengah malam.',
    niat: {
      arabic: 'أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى',
      latin: '"Ushalli fardhal \'isyaa\'i arba\'a raka\'aatin mustaqbilal qiblati adaa\'an lillaahi ta\'aala."',
      translation: 'Aku berniat salat fardu Isya empat rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_4_RAKAAT,
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Tasyahud/Tahiyat Awal',
        subtitle: 'Duduk iftirasy di rakaat kedua',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 11,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir (keempat)',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 12,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  // Sunnah Rawatib Muakkad
  {
    id: 'qobliyah-subuh',
    title: 'Sholat Qobliyah Subuh',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib muakkad 2 rakaat yang dikerjakan sebelum sholat Subuh. Sangat dianjurkan dan tidak boleh ditinggalkan. Nabi SAW bersabda: "Dua rakaat fajar (Subuh) lebih baik dari dunia dan seisinya." (HR. Muslim).',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الصُّبْحِ رَكْعَتَيْنِ قَبْلِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatash shubhi rak\'ataini qabliyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sebelum Subuh karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'qobliyah-dzuhur',
    title: 'Sholat Qobliyah Dzuhur',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib muakkad 2 rakaat yang dikerjakan sebelum sholat Dzuhur. Dikerjakan setelah azan Dzuhur sebelum sholat Dzuhur dimulai. Termasuk dalam 10 rakaat rawatib yang menjaga pahala rumah di surga.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ قَبْلِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatadh dhuhri rak\'ataini qabliyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sebelum Dzuhur karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'badiyah-dzuhur',
    title: 'Sholat Ba\'diyah Dzuhur',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib muakkad 2 rakaat yang dikerjakan sesudah sholat Dzuhur. Dikerjakan langsung setelah sholat Dzuhur selesai. Bersama Qobliyah Dzuhur, Ba\'diyah Dzuhur ini menjaga pahala rumah di surga bagi yang istiqamah menjalankannya.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ بَعْدِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatadh dhuhri rak\'ataini ba\'diyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sesudah Dzuhur karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'PLACEHOLDER',
    title: 'Sholat Ba\'diyah Maghrib',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib muakkad 2 rakaat yang dikerjakan sesudah sholat Maghrib. Dikerjakan langsung setelah sholat Maghrib. Termasuk sholat sunnah yang sangat dianjurkan dan merupakan bagian dari 10 rakaat rawatib muakkad.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ بَعْدِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal maghribi rak\'ataini ba\'diyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sesudah Maghrib karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'badiyah-isya',
    title: 'Sholat Ba\'diyah Isya',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib muakkad 2 rakaat yang dikerjakan sesudah sholat Isya. Dikerjakan langsung setelah sholat Isya selesai. Melengkapi 10 rakaat rawatib muakkad yang menjadi kebiasaan Nabi SAW setiap harinya.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ بَعْدِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal isya\'i rak\'ataini ba\'diyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sesudah Isya karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  // Sunnah Rawatib Ghairu Muakkad
  {
    id: 'qobliyah-ashar',
    title: 'Sholat Qobliyah Ashar',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib ghairu muakkad 2 atau 4 rakaat yang dikerjakan sebelum sholat Ashar. Nabi SAW bersabda: "Allah merahmati orang yang mengerjakan sholat 4 rakaat sebelum Ashar." (HR. Abu Dawud & Tirmidzi).',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْعَصْرِ رَكْعَتَيْنِ قَبْلِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal \'ashri rak\'ataini qabliyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sebelum Ashar karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'qobliyah-maghrib',
    title: 'Sholat Qobliyah Maghrib',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib ghairu muakkad 2 rakaat yang dikerjakan sebelum sholat Maghrib. Nabi SAW bersabda: "Sholatlah sebelum Maghrib... bagi yang mau." (HR. Bukhari). Dikerjakan di antara azan dan iqamah Maghrib.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ قَبْلِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal maghribi rak\'ataini qabliyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sebelum Maghrib karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'qobliyah-isya',
    title: 'Sholat Qobliyah Isya',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah rawatib ghairu muakkad 2 rakaat yang dikerjakan sebelum sholat Isya. Dikerjakan di antara azan dan iqamah Isya. Termasuk sunnah yang dianjurkan meskipun tidak sekuat rawatib muakkad.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ قَبْلِيَّةً لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal isya\'i rak\'ataini qabliyatan lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah dua rakaat sebelum Isya karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  // Sunnah Malam
  {
    id: 'tahajjud',
    title: 'Sholat Tahajjud',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah malam yang dikerjakan setelah tidur lalu bangun kembali, dari selesai Isya hingga sebelum Subuh. Waktu terbaik adalah sepertiga malam terakhir (sekitar pukul 01.00–04.00). Minimal 2 rakaat, bisa hingga 11 rakaat. Allah SWT turun ke langit dunia pada waktu ini untuk mengabulkan doa hamba-Nya.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushallii sunnatat tahajjudi rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Tahajjud dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir (kedua)',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 11,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  {
    id: 'dhuha',
    title: 'Sholat Dhuha',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah yang dikerjakan saat matahari sudah naik (sekitar pukul 07.00\u201311.00 pagi). Minimal 2 rakaat, maksimal 12 rakaat. Waktu terbaik adalah saat matahari mulai terasa panas (sekitar pukul 08.00\u201311.00). Keutamaannya: setiap rakaat Dhuha setara dengan sedekah sendi tubuh manusia, serta membuka pintu rezeki.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الضُّحَى رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushallii sunnatadh dhuhaa rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Dhuha dua rakaat karena Allah Ta\'ala.',
    },
    steps: [
      {
        id: 1,
        title: 'Takbiratul Ihram',
        subtitle: 'Niat dan mengangkat tangan',
        arabic: 'اللهُ أَكْبَرُ',
        latin: '"Allahu Akbar"',
        translation: 'Allah Maha Besar.',
        image: '/images/prayers/takbiratul-ihram.png',
      },
      {
        id: 2,
        title: 'Membaca Doa Iftitah',
        subtitle: 'Berdiri tegak bersedekap',
        arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلا. وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ. لا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        latin: '"Allahu akbar kabiiraa walhamdulillaahi katsiiraa, wa subhaanallaahi bukratan wa\'ashiilaa. Wajjahtu wajhiya lilladzii fatharassamawaati wal ardha haniifan musliman wa maa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil \'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa anaa minal muslimiin."',
        translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah di waktu pagi dan petang. Aku hadapkan wajahku kepada Tuhan yang mencipta langit dan bumi, dengan keadaan lurus dan berserah diri, dan aku bukanlah dari golongan musyrik. Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya. Dan demikianlah aku diperintahkan, dan aku adalah dari golongan orang muslim.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 3,
        title: 'Membaca Surat Al-Fatihah',
        subtitle: 'Membaca surah wajib setiap rakaat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: '"Bismillaahir rahmaanir rahiim. Alhamdulillaahi rabbil \'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na\'budu wa iyyaaka nasta\'iin. Ihdinas shiraathal mustaqiim. Shiraathal ladziina an\'amta \'alaihim, ghairil maghdhuubi \'alaihim waladh dhaalliin."',
        translation: 'Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pemurah lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya Engkaulah yang kami sembah dan hanya kepada Engkaulah kami mohon pertolongan. Tunjukilah kami jalan yang lurus, (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat.',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 4,
        title: 'Membaca Surat Pendek',
        subtitle: 'Membaca salah satu surah atau ayat Al-Qur\'an',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: '"Bismillaahir rahmaanir rahiim. Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yuulad. Wa lam yakul-lahu kufuwan ahad."',
        translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tiada pula diperanakkan, dan tiada seorangpun yang setara dengan Dia. (Contoh: Surah Al-Ikhlas)',
        image: '/images/prayers/bersedekap.png',
      },
      {
        id: 5,
        title: 'Rukuk',
        subtitle: 'Membungkukkan badan dengan rata',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal \'adhiimi wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
        image: '/images/prayers/rukuk.png',
      },
      {
        id: 6,
        title: 'I\'tidal',
        subtitle: 'Bangun dari rukuk',
        arabic: 'سَمِعَ اللهُ لِمَنْ حَمِدَهُ\n\nرَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
        latin: '"Sami\'allaahu liman hamidah.\n\nRabbanaa lakal hamdu mil\'as-samaawaati wa mil\'al-ardhi wa mil\'a maa syi\'ta min syai\'in ba\'du."',
        translation: 'Allah maha mendengar terhadap orang yang memujinya.\n\nYa Allah tuhan kami, bagimu segala puji sepenuh langit dan bumi, dan sepenuh sesuatu yang engkau kehendaki sesudah itu.',
        image: '/images/prayers/itidal.png',
      },
      {
        id: 7,
        title: 'Sujud',
        subtitle: 'Menempelkan dahi, hidung, kedua telapak tangan, lutut, dan jari kaki',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 8,
        title: 'Duduk Diantara Dua Sujud',
        subtitle: 'Duduk iftirasy',
        arabic: 'رَبِّ اغْفِرْ لِي، وَارْحَمْنِي، وَاجْبُرْنِي، وَارْفَعْنِي، وَارْزُقْنِي، وَاهْدِنِي، وَعَافِنِي، وَاعْفُ عَنِّي',
        latin: '"Rabbighfirlii, warhamnii, wajburnii, warfa\'nii, warzuqnii, wahdinii, wa\'aafinii, wa\'fu\'annii."',
        translation: 'Ya Allah ampunilah dosaku, kasihanilah aku, tutuplah aibku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan dan ampunilah aku.',
        image: '/images/prayers/duduk-iftirasy.png',
      },
      {
        id: 9,
        title: 'Sujud Kedua',
        subtitle: 'Melakukan sujud yang sama seperti sebelumnya',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        latin: '"Subhaana rabbiyal a\'laa wa bihamdih." (Dibaca 3x)',
        translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
        image: '/images/prayers/sujud.png',
      },
      {
        id: 10,
        title: 'Tasyahud/Tahiyat Akhir',
        subtitle: 'Duduk tawarruk di rakaat terakhir (kedua)',
        arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ. السَّلامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. السَّلامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لا إِلَهَ إِلا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        latin: '"At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu an laa ilaaha illallaah, wa asyhadu anna muhammadar rasuulullaah. Allahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid. Allahumma baarik \'alaa Muhammad wa \'alaa aali Muhammad, kamaa baarakta \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid."',
        translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi. Semoga keselamatan tetap terlimpah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi bahwa tidak ada tuhan selain Allah dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia. Ya Allah, limpahkanlah keberkahan kepada Nabi Muhammad dan keluarganya, sebagaimana Engkau telah melimpahkan keberkahan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia',
        image: '/images/prayers/duduk-tawarruk.png',
      },
      {
        id: 11,
        title: 'Salam',
        subtitle: 'Menoleh ke kanan dan ke kiri',
        arabic: 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        latin: '"Assalaamu \'alaikum wa rahmatullaah." (Ke kanan lalu ke kiri)',
        translation: 'Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu.',
        image: '/images/prayers/salam-kanan.png',
      }
    ]
  },
  // Sholat Witir
  {
    id: 'witir',
    title: 'Sholat Witir',
    type: 'Sunnah',
    rakaat: 3,
    description: 'Sholat sunnah penutup sholat malam dengan jumlah rakaat ganjil (1, 3, 5, 7, hingga 11 rakaat). Waktunya setelah Isya hingga sebelum Subuh. Jika yakin bisa bangun malam, lebih utama dikerjakan di akhir malam setelah Tahajjud. Jika tidak yakin bisa bangun, dikerjakan sebelum tidur.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْوِتْرِ ثَلَاثَ رَكَعَاتٍ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal witri tsalaatsa raka\'aatin lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah witir tiga rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_WITIR_3,
    steps: STEPS_WITIR_3
  },
  // Sholat Tarawih
  {
    id: 'tarawih',
    title: 'Sholat Tarawih',
    type: 'Sunnah',
    rakaat: 8,
    description: 'Sholat sunnah khusus bulan Ramadhan yang dikerjakan setelah sholat Isya hingga sebelum Subuh. Dikerjakan 2 rakaat salam demi salam. Jumlah rakaat umumnya 8 atau 20 rakaat, lalu dilanjutkan Witir. Dikerjakan secara berjamaah di masjid atau sendiri di rumah.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatat tarawihi rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Tarawih dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_TARAWIH,
    steps: STEPS_2_RAKAAT
  },
  // Sholat Situasional
  {
    id: 'istikharah',
    title: 'Sholat Istikharah',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah 2 rakaat untuk memohon petunjuk Allah ketika dihadapkan pada dua pilihan penting. Dapat dikerjakan kapan saja, namun waktu terbaik adalah sepertiga malam terakhir. Setelah sholat disunnahkan membaca doa Istikharah dan mengikuti kemantapan hati sebagai petunjuk dari Allah.',
    niat: {
      arabic: 'أُصَلِّيْ سUNNAH الْإِسْتِخَارَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal istikharati rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Istikharah dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'hajat',
    title: 'Sholat Hajat',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah 2 rakaat yang dikerjakan ketika memiliki hajat atau keinginan mendesak dan memohon kepada Allah agar dikabulkan. Dapat dikerjakan kapan saja (selain waktu terlarang). Waktu terbaik adalah sepertiga malam terakhir. Setelah sholat dilanjutkan dengan doa dan dzikir.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْحَاجَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal hajati rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Hajat dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'taubat',
    title: 'Sholat Taubat',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah 2 rakaat untuk memohon ampunan Allah atas dosa-dosa yang telah dilakukan, dengan penyesalan mendalam dan niat tidak mengulanginya. Dapat dikerjakan kapan saja kecuali waktu terlarang. Waktu terbaik adalah sepertiga malam terakhir, bersamaan dengan Tahajjud.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatat taubati rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Taubat dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'tahiyatul-masjid',
    title: 'Sholat Tahiyatul Masjid',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah 2 rakaat sebagai penghormatan kepada masjid saat memasukinya, sebelum duduk. Dikerjakan kapan saja termasuk pada waktu yang biasanya terlarang untuk sholat sunnah (seperti setelah Ashar atau Subuh). Nabi SAW bersabda: "Jika salah seorang dari kalian masuk masjid, janganlah duduk sebelum sholat 2 rakaat." (HR. Bukhari & Muslim).',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ تَحِيَّةِ الْمَسْجِدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatat tahiyatil masjidi rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Tahiyatul Masjid dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'tasbih',
    title: 'Sholat Tasbih',
    type: 'Sunnah',
    rakaat: 4,
    description: 'Sholat sunnah 4 rakaat yang istimewa karena membaca tasbih (Subhanallaah walhamdulillaah walaa ilaaha illallaah wallaahu akbar) sebanyak 300 kali secara tersebar dalam setiap gerakan sholat. Dikerjakan sekali sehari, seminggu sekali, sebulan sekali, setahun sekali, atau minimal sekali seumur hidup.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ التَّسْبِيْحِ أَرْبَعَ رَكَعَاتٍ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatat tasbihi arba\'a raka\'atin lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Tasbih empat rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_TARAWIH,
    steps: STEPS_2_RAKAAT
  },
  {
    id: 'wudhu',
    title: 'Sholat Sunnah Wudhu',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah 2 rakaat yang dikerjakan setelah selesai berwudhu. Nabi SAW bersabda bahwa barangsiapa berwudhu dengan sempurna lalu sholat 2 rakaat tanpa terlintas pikiran lain, maka dosanya yang telah lalu akan diampuni. (HR. Bukhari & Muslim). Dikerjakan kapan saja setelah wudhu.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْوُضُوْءِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal wudhu\'i rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Wudhu dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  // Sholat Gerhana
  {
    id: 'kusuf',
    title: 'Sholat Gerhana Matahari',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah muakkad 2 rakaat yang dikerjakan saat terjadi gerhana matahari (kusuf). Bersifat sunnah muakkad dan dikerjakan sejak awal gerhana hingga gerhana selesai. Setiap rakaat terdiri dari 2 kali berdiri, 2 kali membaca Fatihah dan surat, 2 kali rukuk, dan 2 kali sujud. Tidak ada qadha setelah gerhana berakhir.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةً لِكُسُوْفِ الشَّمْسِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatan likusufisy syamsi rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Gerhana Matahari dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_GERHANA,
    steps: STEPS_GERHANA
  },
  {
    id: 'khusuf',
    title: 'Sholat Gerhana Bulan',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah muakkad 2 rakaat yang dikerjakan saat terjadi gerhana bulan (khusuf). Sama seperti sholat gerhana matahari dalam tata caranya, dikerjakan sejak awal hingga akhir gerhana. Dapat dikerjakan sendiri atau berjamaah di masjid. Disunahkan juga untuk berdzikir, bersedekah, dan beristighfar selama gerhana.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْخُسُوْفِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal khusufi rak\'ataini mustaqbilal qiblati lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Gerhana Bulan dua rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_GERHANA,
    steps: STEPS_GERHANA
  },
  {
    id: 'istisqa',
    title: 'Sholat Istisqa',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah 2 rakaat untuk memohon kepada Allah agar diturunkan hujan saat terjadi kekeringan. Dikerjakan pada pagi hari (seperti waktu sholat Ied) secara berjamaah di lapangan. Setelah sholat imam berkhutbah, kemudian berdoa dengan tangan diangkat dan membalik selendang/sorban sebagai simbol permohonan perubahan kondisi.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةَ الْإِسْتِسْقَاءِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatal istisqa\'i rak\'ataini lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Istisqa\' (minta hujan) dua rakaat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_2_RAKAAT,
    steps: STEPS_2_RAKAAT
  },
  // Sholat Ied
  {
    id: 'idul-fitri',
    title: 'Sholat Idul Fitri',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah muakkad 2 rakaat yang dikerjakan pada tanggal 1 Syawal (Idul Fitri) setelah matahari terbit hingga menjelang Dzuhur. Dikerjakan secara berjamaah di lapangan atau masjid. Rakaat pertama terdapat 7 takbir tambahan dan rakaat kedua 5 takbir tambahan sebelum membaca Al-Fatihah. Setelah sholat dilanjutkan khutbah Ied.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةً لِعِيْدِ الْفِطْرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatan li\'iidil fithri rak\'ataini mustaqbilal qiblati lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Idul Fitri dua rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_IED,
    steps: STEPS_IED
  },
  {
    id: 'idul-adha',
    title: 'Sholat Idul Adha',
    type: 'Sunnah',
    rakaat: 2,
    description: 'Sholat sunnah muakkad 2 rakaat yang dikerjakan pada tanggal 10 Dzulhijjah (Idul Adha) setelah matahari terbit hingga menjelang Dzuhur. Tata caranya sama dengan sholat Idul Fitri dengan takbir tambahan. Setelah sholat dilanjutkan khutbah dan bagi yang mampu dapat melaksanakan ibadah qurban.',
    niat: {
      arabic: 'أُصَلِّيْ سُنَّةً لِعِيْدِ الْأَضْحَى رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلَّهِ تَعَالَى',
      latin: '"Ushalli sunnatan li\'iidil adhaa rak\'ataini mustaqbilal qiblati lillaahi ta\'aalaa."',
      translation: 'Aku niat sholat sunnah Idul Adha dua rakaat menghadap kiblat karena Allah Ta\'ala.',
    },
    rakaatNotes: NOTES_IED,
    steps: STEPS_IED
  }
];
