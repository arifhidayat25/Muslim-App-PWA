# Muslim Lifestyle PWA 🕌

<p align="center">
  <img src="public/icons/icon-192x192.png" alt="Muslim Lifestyle Logo" width="120">
</p>

<p align="center">
  <strong>Aplikasi Muslim Lengkap untuk Kehidupan Islami Sehari-hari</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/versi-3.0.0-brightgreen" alt="Version 3.0.0">
  <img src="https://img.shields.io/badge/PWA-ready-blue" alt="PWA Ready">
  <img src="https://img.shields.io/badge/React-18-61dafb" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178c6" alt="TypeScript">
</p>

<p align="center">
  <a href="#-fitur-utama">Fitur</a> •
  <a href="#-teknologi-yang-digunakan">Teknologi</a> •
  <a href="#-instalasi--cara-menjalankan">Instalasi</a> •
  <a href="#-struktur-folder">Struktur</a> •
  <a href="#-api-yang-digunakan">API</a> •
  <a href="#-changelog">Changelog</a>
</p>

---

## 📱 Tentang Aplikasi

Muslim Lifestyle adalah **Progressive Web App (PWA)** komprehensif yang dirancang untuk membantu aktivitas ibadah harian umat Muslim. Aplikasi ini kaya fitur, modern, dan dapat diinstal di perangkat Anda untuk akses offline. Dibangun dengan teknologi web terkini untuk memberikan pengalaman pengguna yang optimal.

---

## ✨ Fitur Utama

### 📖 Al-Qur'an Digital
- Baca **114 surah** lengkap dengan terjemahan & transliterasi Latin Bahasa Indonesia
- Audio murattal **full surah** maupun **per ayat** dengan pilihan Qari
- Bookmark ayat favorit & navigasi langsung ke ayat yang di-bookmark
- **Mode Tes Hafalan** — sembunyikan sebagian/seluruh kata Arab, ketuk untuk mengungkap
- **Pengaturan tampilan** — tampil/sembunyikan Arab, Latin, Terjemahan; atur ukuran font Arab
- **Bagikan Ayat** — berbagi ayat dengan template kartu visual yang indah (*QuranShareModal*)
- Salin ayat beserta terjemahan ke clipboard
- Pelacakan sesi baca otomatis (*ReadSession*)
- Tracking progress khatam terintegrasi

### 🙏 Doa Harian
- Kumpulan doa sehari-hari yang diambil secara dinamis dari API
- Pencarian dan filter berdasarkan kategori
- Saran doa otomatis berdasarkan waktu hari

### 📿 Dzikir & Tasbih
- Tasbih digital dengan haptic feedback
- Daftar dzikir sunnah harian dengan target hitung
- *Progress bar* untuk tracking pencapaian harian
- Counter yang dapat di-reset

### 📚 Hadits Harian & Koleksi Hadits
- Akses hadits shahih dari berbagai kitab (Bukhari, Muslim, dll.)
- Tampilan per bab & per hadits yang terstruktur
- **Bagikan Hadits** — berbagi hadits dengan template kartu visual (*HadithShareModal*)
- Update otomatis setiap hari

### ⏰ Jadwal Sholat
- Waktu sholat akurat berdasarkan lokasi GPS
- Pilihan kota manual dari ratusan kota Indonesia
- Countdown ke waktu sholat berikutnya
- Notifikasi pengingat adzan (opsional)

### 🧭 Arah Kiblat
- Kompas kiblat interaktif menggunakan sensor orientasi perangkat
- Jarak ke Ka'bah dalam kilometer
- Kalibrasi kompas otomatis

### 📅 Kalender Islami
- Kalender Masehi & Hijriah terintegrasi
- Hari-hari besar Islam otomatis setiap bulan
- Tampilan informatif dan modern

### 🌟 Asmaul Husna
- 99 Nama Allah dengan tampilan interaktif
- Tulisan Arab, Latin, dan terjemahan
- Animasi dan desain yang indah

### 🕋 Panduan Sholat *(Ditingkatkan di v3.0.0)*
- Panduan visual **langkah-demi-langkah** untuk sholat Fardu & Sunnah
- Niat sholat dalam Arab, Latin, dan terjemahan
- Format *carousel* yang mudah diikuti
- **Panduan Per Rakaat** (*rakaatNotes*) — catatan khusus untuk setiap rakaat sholat
- Filter berdasarkan tipe (Fardu / Sunnah) & pencarian nama sholat
- Daftar gerakan sholat dengan visual progres langkah

### 📋 Kumpulan Niat Sholat
- Niat lengkap untuk berbagai jenis sholat
- Tampilan Arab, Latin, dan terjemahan

### 🕌 Pencari Masjid
- Temukan masjid terdekat dari lokasi Anda
- Integrasi dengan layanan peta
- Informasi jarak dan navigasi

### 📊 Aktivitas & Progres
- **Riwayat Bacaan** — daftar surah yang pernah dibaca beserta durasi
- **Bookmark Ayat** — navigasi cepat ke ayat yang di-bookmark
- **Target Khatam** — kalkulator jadwal & tracker progres khatam Al-Qur'an

### 🗂️ Halaman Semua Fitur *(Baru di v3.0.0)*
- Tampilan grid semua fitur yang dikelompokkan berdasarkan kategori (*Ibadah, Dzikir & Wirid, Ilmu & Informasi, Aktivitas Saya*)
- Pencarian fitur secara real-time

### ⚙️ Fitur PWA
- Dapat diinstal di desktop & mobile
- Akses offline dengan Service Worker (Workbox)
- Update otomatis dengan notifikasi
- Ukuran ringan dan performa cepat

---

## 🚀 Teknologi yang Digunakan

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | React 18 + Vite 6 |
| **Bahasa** | TypeScript 5.7 |
| **Styling** | Tailwind CSS 3.4 |
| **Komponen UI** | shadcn/ui + Radix UI |
| **State Management** | Zustand 5 |
| **Routing** | React Router 7 |
| **Animasi** | Motion (Framer Motion) 11 |
| **Charts** | Recharts |
| **PWA** | vite-plugin-pwa + Workbox |
| **Notifications** | Sonner |
| **Image Export** | html2canvas |

---

## 🌐 API yang Digunakan

| API | Kegunaan | URL |
|-----|----------|-----|
| **equran.id** | Al-Qur'an, surah, ayat & terjemahan | [equran.id/apiv2](https://equran.id/apidev/v2) |
| **open-api.my.id** | Doa Harian | [open-api.my.id](https://open-api.my.id/api/doa) |
| **Al-Adhan API** | Jadwal Sholat, Kiblat, Kalender Hijriah | [aladhan.com](https://aladhan.com/prayer-times-api) |
| **Hadith API** | Koleksi Hadits Shahih | [API Internal/Eksternal] |

---

## 🛠️ Instalasi & Cara Menjalankan

### Prasyarat
- Node.js 18+
- npm atau yarn

### Langkah Instalasi

1. **Clone Repository**
   ```bash
   git clone https://github.com/arifhidayat25/Muslim-App-PWA.git
   cd Muslim-App-PWA
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Jalankan Development Server**
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:5173`

4. **Build untuk Produksi**
   ```bash
   npm run build
   ```
   Output akan berada di folder `build/`

5. **Pratinjau Versi Produksi**
   ```bash
   npm run preview
   ```

---

## 📂 Struktur Folder

```
Muslim-Lifestyle-PWA/
├── 📁 public/                    # Aset statis
│   ├── icons/                    # Ikon PWA berbagai ukuran
│   ├── screenshots/              # Screenshot untuk PWA manifest
│   └── assets/                   # Gambar dan aset lainnya
│
├── 📁 src/
│   ├── 📁 components/            # Komponen React
│   │   ├── ui/                   # Komponen shadcn/ui (48 komponen)
│   │   ├── animations/           # Komponen animasi
│   │   ├── doa/                  # Komponen fitur Doa
│   │   ├── dzikr/                # Komponen fitur Dzikir
│   │   ├── hadith/               # Komponen fitur Hadits
│   │   ├── khatam/               # Komponen tracking Khatam
│   │   ├── loading/              # Skeleton & loading states
│   │   ├── quran/                # Komponen pembaca Quran
│   │   ├── reading/              # Komponen riwayat baca
│   │   ├── AudioPlayer.tsx       # Pemutar audio murattal
│   │   ├── BottomNav.tsx         # Navigasi bawah
│   │   ├── QuranShareModal.tsx   # Modal berbagi ayat Al-Qur'an  ← NEW
│   │   ├── HadithShareModal.tsx  # Modal berbagi hadits           ← NEW
│   │   ├── InstallPrompt.tsx     # Prompt instalasi PWA
│   │   └── OfflineIndicator.tsx  # Indikator status offline
│   │
│   ├── 📁 data/                  # Data statis aplikasi
│   │   └── sholat-data.ts        # Data panduan sholat & rakaatNotes
│   │
│   ├── 📁 hooks/                 # Custom React Hooks
│   │   ├── useAudioPlayer.ts     # Hook pemutar audio
│   │   ├── useDoaList.ts         # Hook daftar doa
│   │   ├── useDynamicTheme.ts    # Hook tema dinamis
│   │   ├── useHaptic.ts          # Hook haptic feedback
│   │   ├── useHijriDate.ts       # Hook konversi tanggal Hijriah
│   │   ├── useIslamicEvents.ts   # Hook hari besar Islam
│   │   ├── usePWA.ts             # Hook utilitas PWA
│   │   ├── useParallax.ts        # Hook efek parallax
│   │   ├── usePrayerTimes.ts     # Hook jadwal sholat
│   │   ├── useQiblaDirection.ts  # Hook arah kiblat
│   │   ├── useQuranSurahList.ts  # Hook daftar surah
│   │   ├── useScrollDetection.ts # Hook deteksi scroll
│   │   └── useSurahDetail.ts     # Hook detail surah
│   │
│   ├── 📁 lib/                   # Layanan & Utilities
│   │   ├── doa-service.ts        # Layanan API doa
│   │   ├── doa-suggester.ts      # Algoritma saran doa
│   │   ├── dzikr-sunnah.ts       # Data dzikir sunnah
│   │   ├── hadith-service.ts     # Layanan API hadits
│   │   ├── khatam-calculator.ts  # Kalkulator jadwal khatam
│   │   ├── mock-data.ts          # Data kota Indonesia
│   │   ├── mosque-service.ts     # Layanan pencari masjid
│   │   ├── prayer-service.ts     # Layanan jadwal sholat
│   │   ├── quran-service.ts      # Layanan API Al-Qur'an
│   │   ├── store.ts              # Zustand global store
│   │   └── utils.ts              # Utilitas umum
│   │
│   ├── 📁 pages/                 # Halaman Aplikasi (20 halaman)
│   │   ├── Dashboard.tsx         # Beranda utama
│   │   ├── MenuPage.tsx          # Profil, pengaturan & menu
│   │   ├── AllFeaturesPage.tsx   # Grid semua fitur        ← NEW
│   │   ├── QuranPage.tsx         # Daftar surah Al-Qur'an
│   │   ├── QuranDetailPage.tsx   # Baca surah + mode tes   ← ENHANCED
│   │   ├── DoaPage.tsx           # Daftar doa harian
│   │   ├── DhikrPage.tsx         # Tasbih digital
│   │   ├── DailyDzikrPage.tsx    # Dzikir sunnah harian
│   │   ├── DailyHadithPage.tsx   # Hadits harian
│   │   ├── HadithListPage.tsx    # Daftar hadits per kitab
│   │   ├── PrayerPage.tsx        # Jadwal sholat
│   │   ├── NiatPage.tsx          # Kumpulan niat sholat
│   │   ├── PanduanSholatPage.tsx # Panduan sholat + rakaat ← ENHANCED
│   │   ├── QiblaPage.tsx         # Kompas kiblat
│   │   ├── CalendarPage.tsx      # Kalender Islami Hijriah
│   │   ├── AsmaulHusnaPage.tsx   # 99 Nama Allah
│   │   ├── BookmarksPage.tsx     # Ayat yang di-bookmark
│   │   ├── ReadHistoryPage.tsx   # Riwayat bacaan
│   │   ├── KhatamProgressPage.tsx# Progress target khatam
│   │   └── MosqueFinderPage.tsx  # Pencari masjid terdekat
│   │
│   ├── 📁 styles/                # Global Styles
│   │   └── globals.css           # CSS global & theme tokens
│   │
│   ├── App.tsx                   # Root component & routing
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind imports
│
├── dataAsmaulHusna.json          # Data 99 Asmaul Husna
├── vite.config.ts                # Konfigurasi Vite & PWA
├── tailwind.config.ts            # Konfigurasi Tailwind
├── tsconfig.json                 # Konfigurasi TypeScript
└── package.json                  # Dependencies & scripts
```

---

## 📜 Scripts yang Tersedia

| Perintah | Deskripsi |
|----------|-----------|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build untuk produksi |
| `npm run preview` | Preview hasil build |
| `npm run lint` | Menjalankan ESLint |

---

## 🗺️ Rute Aplikasi

| Path | Halaman |
|------|---------|
| `/` | Dashboard / Beranda |
| `/quran` | Daftar Surah Al-Qur'an |
| `/quran/:id` | Baca Surah Detail |
| `/doa` | Doa Harian |
| `/dhikr` | Tasbih Digital |
| `/dzikr-sunnah` | Dzikir Sunnah Harian |
| `/prayer` | Jadwal Sholat |
| `/sholat` | Panduan Sholat |
| `/niat` | Kumpulan Niat Sholat |
| `/qibla` | Kompas Kiblat |
| `/calendar` | Kalender Islami |
| `/asmaul-husna` | 99 Asmaul Husna |
| `/hadith` | Hadits Harian |
| `/hadith/:bookId` | Daftar Hadits Per Kitab |
| `/bookmarks` | Bookmark Ayat |
| `/read-history` | Riwayat Bacaan |
| `/khatam` | Progress Target Khatam |
| `/mosque-finder` | Pencari Masjid Terdekat |
| `/semua-fitur` | Grid Semua Fitur |
| `/menu` | Profil & Pengaturan |

---

## 🎨 Tema & Kustomisasi

Aplikasi mendukung:
- **Dark Mode** — Tema gelap yang nyaman di mata
- **Light Mode** — Tema terang untuk penggunaan siang hari
- **Dynamic Theme** — Tema otomatis mengikuti preferensi sistem

---

## 📋 Changelog

### v3.0.0 (Februari 2026) — *Current*

#### ✨ Fitur Baru
- **Halaman Semua Fitur** (`/semua-fitur`) — grid semua fitur yang dikategorikan dengan pencarian real-time
- **QuranShareModal** — modal berbagi ayat Al-Qur'an dengan template kartu visual estetik
- **HadithShareModal** — modal berbagi hadits dengan template kartu visual
- **Mode Tes Hafalan Al-Qur'an** — sembunyikan kata Arab (mudah/sulit), ketuk untuk mengungkap
- **Panduan Per Rakaat** (`rakaatNotes`) — catatan spesifik tiap rakaat pada panduan sholat fardu
- **Menu Utama Dashboard** — 4 fitur utama ditampilkan sebagai grid 2×2 di beranda
- Tombol *"Lihat Semua Fitur"* di beranda mengarah ke `AllFeaturesPage`

#### 🔧 Peningkatan
- **QuranDetailPage**: pengaturan tampilan (Arab/Latin/Terjemahan toggle, ukuran font), navigasi scroll ke bookmark via hash URL
- **PanduanSholatPage**: pencarian sholat, filter Fardu/Sunnah, daftar gerakan dengan indikator progres
- **MenuPage**: bottom sheet pilih kota dengan deteksi GPS & pencarian, statistik aktivitas pengguna
- Tracking sesi baca otomatis tersimpan ke store

#### 🏗️ Halaman & Komponen
- Total **20 halaman** aktif dengan routing lengkap
- Komponen share modal (`QuranShareModal`, `HadithShareModal`) dengan `html2canvas` untuk ekspor gambar
- Data sholat (`sholat-data.ts`) diperkaya dengan field `rakaatNotes`

### v2.0.0
- Penambahan Panduan Sholat, Niat Sholat, Kalender Islami
- Asmaul Husna interaktif
- Progressive Web App dengan Service Worker

### v1.0.0
- Rilis awal: Al-Qur'an, Jadwal Sholat, Kiblat, Doa, Dzikir

---

## 📄 Atribusi & Lisensi

### Atribusi
- Komponen UI: [shadcn/ui](https://ui.shadcn.com/) (MIT License)
- Ikon: [Lucide Icons](https://lucide.dev/) (ISC License)
- Material Symbols: [Google Fonts](https://fonts.google.com/icons)
- Ikon gerakan sholat: [Freepik - Flaticon](https://www.flaticon.com/free-icons/islamic-prayer)

### Lisensi
Proyek ini dilisensikan di bawah **MIT License**.

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:
1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

---

## 📞 Kontak

**Arif Hidayat** — [@arifhidayat25](https://github.com/arifhidayat25)

Project Link: [https://github.com/arifhidayat25/Muslim-App-PWA](https://github.com/arifhidayat25/Muslim-App-PWA)

---

<p align="center">
  Made with ❤️ for the Muslim Community • v3.0.0
</p>