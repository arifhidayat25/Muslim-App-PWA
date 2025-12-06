# PWA Icons - Panduan Pembuatan

## Icons yang Sudah Ada ✓
- icon-192x192.png
- icon-512x512.png

## Icons yang Perlu Dibuat

Untuk PWA yang optimal, Anda perlu membuat icon-icon berikut dari icon yang sudah ada (192x192 atau 512x512):

### Favicon
- `icon-16x16.png` (16x16 pixels)
- `icon-32x32.png` (32x32 pixels)

### PWA Icons
- `icon-72x72.png` (72x72 pixels)
- `icon-96x96.png` (96x96 pixels)
- `icon-128x128.png` (128x128 pixels)
- `icon-144x144.png` (144x144 pixels)
- `icon-152x152.png` (152x152 pixels)
- `icon-180x180.png` (180x180 pixels) - untuk Apple Touch Icon
- `icon-384x384.png` (384x384 pixels)

## Cara Membuat Icons

### Opsi 1: Menggunakan Online Tool
1. Buka https://realfavicongenerator.net/
2. Upload icon-512x512.png
3. Download semua ukuran yang dihasilkan
4. Rename sesuai dengan format di atas
5. Simpan di folder `public/icons/`

### Opsi 2: Menggunakan ImageMagick (Command Line)
```bash
# Install ImageMagick terlebih dahulu
# Kemudian jalankan:

cd public/icons

# Generate semua ukuran dari icon-512x512.png
magick icon-512x512.png -resize 16x16 icon-16x16.png
magick icon-512x512.png -resize 32x32 icon-32x32.png
magick icon-512x512.png -resize 72x72 icon-72x72.png
magick icon-512x512.png -resize 96x96 icon-96x96.png
magick icon-512x512.png -resize 128x128 icon-128x128.png
magick icon-512x512.png -resize 144x144 icon-144x144.png
magick icon-512x512.png -resize 152x152 icon-152x152.png
magick icon-512x512.png -resize 180x180 icon-180x180.png
magick icon-512x512.png -resize 384x384 icon-384x384.png
```

### Opsi 3: Menggunakan PWA Asset Generator
```bash
npm install -g pwa-asset-generator

# Generate semua icons
pwa-asset-generator public/icons/icon-512x512.png public/icons --icon-only
```

## Screenshot untuk Install Prompt

Buat screenshot aplikasi untuk install prompt yang lebih menarik:

1. Buka aplikasi di browser (mobile view)
2. Ambil screenshot halaman utama (540x720 pixels atau 1080x1920)
3. Simpan sebagai `public/screenshots/screenshot-1.png`

Untuk hasil terbaik, ambil screenshot dari:
- Halaman Dashboard
- Halaman Jadwal Sholat
- Halaman Al-Quran

## Catatan
- Semua icons harus format PNG
- Gunakan background transparan jika memungkinkan
- Pastikan icon terlihat jelas di semua ukuran
- Test di berbagai device untuk memastikan kualitas
