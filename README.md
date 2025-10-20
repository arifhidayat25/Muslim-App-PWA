

# Muslim Lifestyle PWA 🕌

Selamat datang di Muslim Lifestyle, sebuah Progressive Web App (PWA) yang dirancang untuk membantu aktivitas ibadah harian umat Muslim. Aplikasi ini kaya fitur, modern, dan dapat diinstal di perangkat Anda untuk akses offline.

## ✨ Fitur Utama

  - **📖 Al-Qur'an Digital:** Baca 114 surah lengkap dengan terjemahan, audio murattal per ayat, pencarian, *bookmark* ayat, dan pelacakan bacaan terakhir (*last read*).
  - **🙏 Doa Harian:** Kumpulan doa sehari-hari yang diambil secara dinamis dari API, lengkap dengan pencarian dan filter kategori.
  - **📿 Dzikir & Tasbih:** Fitur tasbih digital untuk menghitung dzikir dan daftar dzikir harian dengan target dan *progress bar*.
  - **⏰ Jadwal Sholat:** Waktu sholat yang akurat dan otomatis menyesuaikan berdasarkan lokasi GPS pengguna atau kota yang dipilih.
  - **🧭 Arah Kiblat:** Kompas kiblat interaktif yang menggunakan sensor orientasi perangkat untuk menunjukkan arah Ka'bah.
  - **📅 Kalender Islami:** Kalender Masehi yang terintegrasi dengan penanggalan Hijriah dan menampilkan hari-hari besar Islam secara otomatis setiap bulannya.
  - **🌟 Asmaul Husna:** Tampilan interaktif 99 Nama Allah yang indah, lengkap dengan tulisan Arab, Latin, dan terjemahan.
  - **🕋 Panduan Sholat:** Panduan visual langkah-demi-langkah untuk gerakan dan bacaan sholat, disajikan dalam format *carousel* yang mudah diikuti.
  - **⚙️ PWA Siap Instal:** Aplikasi ini adalah PWA penuh, dapat diinstal di desktop maupun perangkat seluler, dan dapat diakses secara offline.

## 🚀 Teknologi yang Digunakan

  - **Framework:** React dengan Vite
  - **Bahasa:** TypeScript
  - **Styling:** Tailwind CSS dengan komponen dari shadcn/ui
  - **State Management:** Zustand
  - **Routing:** React Router
  - **PWA:** `vite-plugin-pwa`

## 🌐 API yang Digunakan

Aplikasi ini mengandalkan beberapa API eksternal untuk menyediakan data yang dinamis dan akurat:

  - **Al-Qur'an:** [equran.id](https://www.google.com/search?q=https://equran.id/apiv2)
  - **Doa Harian:** [open-api.my.id](https://www.google.com/search?q=https://open-api.my.id/api/doa)
  - **Jadwal Sholat, Arah Kiblat, Kalender:** [Al-Adhan API](https://aladhan.com/prayer-times-api)

## 🛠️ Instalasi & Cara Menjalankan

Untuk menjalankan proyek ini di lingkungan lokal, ikuti langkah-langkah berikut:

1.  **Clone Repository**

    ```bash
    git clone [URL_REPOSITORY_ANDA]
    cd [NAMA_FOLDER_PROYEK]
    ```

2.  **Install Dependencies**
    Gunakan `npm` untuk menginstal semua paket yang dibutuhkan.

    ```bash
    npm install
    ```

3.  **Jalankan Development Server**
    Perintah ini akan menjalankan aplikasi dalam mode pengembangan di `http://localhost:3000`.

    ```bash
    npm run dev
    ```

4.  **Build untuk Produksi**
    Perintah ini akan membuat versi PWA yang siap di-deploy di dalam folder `build`.

    ```bash
    npm run build
    ```

5.  **Pratinjau Versi Produksi**
    Gunakan perintah ini untuk menjalankan hasil dari folder `build` dan menguji fungsionalitas PWA, termasuk instalasi.

    ```bash
    npm run preview
    ```

## 📂 Struktur Folder

Proyek ini disusun dengan struktur folder yang jelas untuk kemudahan navigasi:

```
/
├── public/               # Aset statis (ikon, gambar, screenshots)
├── src/
│   ├── components/       # Komponen UI (BottomNav, AudioPlayer, dll.)
│   │   └── ui/           # Komponen shadcn/ui
│   ├── hooks/            # Custom hooks (usePrayerTimes, useDoaList, dll.)
│   ├── lib/              # Layanan API (quran-service, prayer-service) dan state (store)
│   ├── pages/            # Komponen halaman utama untuk setiap fitur
│   ├── App.tsx           # Komponen root dan routing aplikasi
│   └── main.tsx          # Titik masuk utama aplikasi
├── dataAsmaulHusna.json  # Data statis untuk Asmaul Husna
├── vite.config.ts        # Konfigurasi Vite & PWA
└── package.json
```

## 📜 Atribusi & Lisensi

  - Komponen UI menggunakan [shadcn/ui](https://ui.shadcn.com/) (Lisensi MIT).
  - Ikon gerakan sholat oleh [Freepik - Flaticon](https://www.flaticon.com/free-icons/islamic-prayer).
  - Proyek ini dilisensikan di bawah Lisensi MIT.