# Muslim Lifestyle PWA 🕌

<p align="center">
  <img src="public/icons/icon-192x192.png" alt="Muslim Lifestyle Logo" width="120">
</p>

<p align="center">
  <strong>Aplikasi Muslim Lengkap untuk Kehidupan Islami Sehari-hari</strong>
</p>

<p align="center">
  <a href="#-fitur-utama">Fitur</a> •
  <a href="#-teknologi-yang-digunakan">Teknologi</a> •
  <a href="#-instalasi--cara-menjalankan">Instalasi</a> •
  <a href="#-struktur-folder">Struktur</a> •
  <a href="#-api-yang-digunakan">API</a>
</p>

---

## 📱 Tentang Aplikasi

Muslim Lifestyle adalah Progressive Web App (PWA) komprehensif yang dirancang untuk membantu aktivitas ibadah harian umat Muslim. Aplikasi ini kaya fitur, modern, dan dapat diinstal di perangkat Anda untuk akses offline. Dibangun dengan teknologi web terkini untuk memberikan pengalaman pengguna yang optimal.

---

## ✨ Fitur Utama

### 📖 Al-Qur'an Digital
- Baca 114 surah lengkap dengan terjemahan Bahasa Indonesia
- Audio murattal per ayat dengan kontrol pemutar
- Pencarian ayat dan surah
- *Bookmark* ayat favorit
- Pelacakan bacaan terakhir (*last read*)
- Progress khatam dengan kalkulator jadwal

### 🙏 Doa Harian
- Kumpulan doa sehari-hari yang diambil secara dinamis dari API
- Pencarian dan filter berdasarkan kategori
- Saran doa otomatis berdasarkan waktu

### 📿 Dzikir & Tasbih
- Tasbih digital dengan haptic feedback
- Daftar dzikir sunnah harian dengan target
- *Progress bar* untuk tracking pencapaian
- Counter yang dapat di-reset

### 📚 Hadits Harian
- Koleksi hadits shahih dari berbagai sumber
- Tampilan yang bersih dan mudah dibaca
- Update otomatis setiap hari

### ⏰ Jadwal Sholat
- Waktu sholat akurat berdasarkan lokasi GPS
- Pilihan kota manual jika GPS tidak tersedia
- Countdown ke waktu sholat berikutnya
- Notifikasi pengingat (opsional)

### 🧭 Arah Kiblat
- Kompas kiblat interaktif
- Menggunakan sensor orientasi perangkat
- Jarak ke Ka'bah dalam kilometer
- Kalibrasi kompas otomatis

### 📅 Kalender Islami
- Kalender Masehi & Hijriah terintegrasi
- Hari-hari besar Islam otomatis setiap bulan
- Tampilan yang informatif dan modern

### 🌟 Asmaul Husna
- 99 Nama Allah dengan tampilan interaktif
- Tulisan Arab, Latin, dan terjemahan
- Animasi dan desain yang indah

### 🕋 Panduan Sholat
- Panduan visual langkah-demi-langkah
- Gerakan dan bacaan sholat lengkap
- Format *carousel* yang mudah diikuti
- Niat sholat untuk berbagai jenis sholat

### 🕌 Pencari Masjid
- Temukan masjid terdekat dari lokasi Anda
- Integrasi dengan layanan peta
- Informasi jarak dan navigasi

### ⚙️ Fitur PWA
- Dapat diinstal di desktop & mobile
- Akses offline dengan Service Worker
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
| **Animasi** | Framer Motion |
| **Charts** | Recharts |
| **PWA** | vite-plugin-pwa + Workbox |
| **Notifications** | Sonner |

---

## 🌐 API yang Digunakan

Aplikasi ini mengandalkan beberapa API eksternal untuk menyediakan data yang dinamis dan akurat:

| API | Kegunaan | URL |
|-----|----------|-----|
| **equran.id** | Al-Qur'an & Terjemahan | [equran.id/apiv2](https://equran.id/apidev/v2) |
| **open-api.my.id** | Doa Harian | [open-api.my.id](https://open-api.my.id/api/doa) |
| **Al-Adhan API** | Jadwal Sholat, Kiblat, Kalender | [aladhan.com](https://aladhan.com/prayer-times-api) |
| **Hadits API** | Koleksi Hadits | API Internal |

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
│   ├── screenshots/              # Screenshot untuk manifest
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
│   │   ├── InstallPrompt.tsx     # Prompt instalasi PWA
│   │   └── OfflineIndicator.tsx  # Indikator status offline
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
│   │   ├── mosque-service.ts     # Layanan pencari masjid
│   │   ├── prayer-service.ts     # Layanan jadwal sholat
│   │   ├── quran-service.ts      # Layanan API Al-Qur'an
│   │   ├── store.ts              # Zustand store
│   │   └── utils.ts              # Utilitas umum
│   │
│   ├── 📁 pages/                 # Halaman Aplikasi
│   │   ├── Dashboard.tsx         # Halaman utama
│   │   ├── MenuPage.tsx          # Menu fitur lengkap
│   │   ├── QuranPage.tsx         # Daftar surah
│   │   ├── QuranDetailPage.tsx   # Detail & baca surah
│   │   ├── DoaPage.tsx           # Daftar doa
│   │   ├── DhikrPage.tsx         # Tasbih digital
│   │   ├── DailyDzikrPage.tsx    # Dzikir harian
│   │   ├── DailyHadithPage.tsx   # Hadits harian
│   │   ├── PrayerPage.tsx        # Panduan sholat
│   │   ├── NiatPage.tsx          # Kumpulan niat sholat
│   │   ├── QiblaPage.tsx         # Kompas kiblat
│   │   ├── CalendarPage.tsx      # Kalender Islami
│   │   ├── AsmaulHusnaPage.tsx   # 99 Nama Allah
│   │   ├── BookmarksPage.tsx     # Ayat tersimpan
│   │   ├── ReadHistoryPage.tsx   # Riwayat baca
│   │   ├── KhatamProgressPage.tsx # Progress khatam
│   │   └── MosqueFinderPage.tsx  # Pencari masjid
│   │
│   ├── 📁 styles/                # Global Styles
│   │   └── globals.css           # CSS global & theme
│   │
│   ├── App.tsx                   # Root component & routing
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind imports
│
├── dataAsmaulHusna.json          # Data 99 Asmaul Husna
├── vite.config.ts                # Konfigurasi Vite & PWA
├── tailwind.config.js            # Konfigurasi Tailwind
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

## 🎨 Tema & Kustomisasi

Aplikasi mendukung:
- **Dark Mode** - Tema gelap yang nyaman di mata
- **Light Mode** - Tema terang untuk penggunaan siang hari
- **Dynamic Theme** - Tema yang menyesuaikan berdasarkan waktu

---

## 📄 Atribusi & Lisensi

### Atribusi
- Komponen UI: [shadcn/ui](https://ui.shadcn.com/) (MIT License)
- Ikon: [Lucide Icons](https://lucide.dev/) (ISC License)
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

**Arif Hidayat** - [@arifhidayat25](https://github.com/arifhidayat25)

Project Link: [https://github.com/arifhidayat25/Muslim-App-PWA](https://github.com/arifhidayat25/Muslim-App-PWA)

---

<p align="center">
  Made with ❤️ for the Muslim Community
</p>