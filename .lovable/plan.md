
# Ramadhan Lantern 🏮
**Catatan Ibadah Harian Ramadhan — Mobile-First PWA**

## Design & Theme
- **Ramadhan aesthetic**: gradient hijau-kuning muda (#DDEB9D → #F6F8D5), primary hijau (#4F6F52), aksen emas (#D4AF37)
- **Dark mode**: latar gelap (#0F1E14), card gelap (#182A1F), teks terang
- **Dekorasi**: lantern SVG di header, crescent watermark, islamic geometric pattern (opacity rendah), chibi muslim illustration
- **Semua icon custom SVG** — tidak pakai icon library
- **Glass morphism cards** dengan backdrop blur
- **Fixed header** (logo + hamburger) + **fixed bottom nav** (glass blur) dengan floating (+) button gradient hijau-emas

## Pages & Features

### 1. Dashboard (/)
Halaman utama "Hari Ini" dengan card-card:
- **Welcome Card**: Salam + tanggal + ringkasan (puasa, sholat x/5, ngaji)
- **Fasting Card**: Toggle puasa + pilih tipe (Ramadhan/Sunnah/Uzur/Lainnya) + alasan opsional
- **Prayer Checklist**: 5 sholat wajib dengan toggle, auto-timestamp, progress bar, tombol "Tandai Semua" & "Reset", badge "Lengkap" saat 5/5
- **Sunnah Section** (collapsible): Tarawih + Witir (dengan pilihan rakaat), Dhuha, Tahajud
- **Quran Card**: Stepper halaman (+/-), preset cepat (+1/+2/+5), catatan, referensi surah/juz
- **Muhasabah** (collapsible): Syukur, perbaikan, highlight hari ini
- **Mood/Energy**: Slider 1-5 untuk mood & energi
- **Auto-save** setiap perubahan ke localStorage

### 2. Quick Add (+) Modal
- Bottom sheet modal dari tombol (+) di bottom nav
- Toggle cepat: Puasa, 5 Sholat, Stepper halaman Quran, catatan singkat
- Auto-save

### 3. Riwayat (/history)
- Daftar tanggal (terbaru di atas) dengan badge status (Puasa, Sholat x/5, Ngaji halaman)
- Filter: Puasa saja, Sholat lengkap, Ngaji > 0
- Klik baris → buka Detail Editor untuk edit lengkap data tanggal tersebut

### 4. Tools (/tools)
- Placeholder halaman coming soon: Jadwal sholat, Imsakiyah, preview lokasi

### 5. Profil (/profile)
- **Profile Editor**: Nama, username, bio, lokasi, avatar (preset SVG / upload base64), goals (target ngaji/hari, target rakaat tarawih, catatan)
- **Statistik**: Total hari puasa, hari sholat lengkap, total halaman Quran, rata-rata/hari, streak puasa/sholat/ngaji
- **Grafik** (Recharts): Line chart (halaman Quran/hari), Bar chart (sholat completion/hari), Pie chart (puasa vs tidak)
- **Data Management**: Export JSON, Import JSON (merge/replace), Reset data (konfirmasi ketik "RESET")

### 6. Tentang (/about)
- Deskripsi app + daftar fitur
- Info developer (Rahmat Dev, Mobile Web Developer, v1.0.0, 2026)
- Tombol "Join Saluran WhatsApp Developer" → link WhatsApp channel

## Navigation
- **Drawer menu** (slide dari kanan): semua halaman + shortcut statistik, export/import, dark mode toggle, reset, about, WhatsApp channel
- **Bottom nav** (fixed, glass blur): Dashboard, Riwayat, (+) Quick Add, Tools, Profil

## Data & Storage
- Semua data di **localStorage** (records, settings, profile)
- Auto-create record hari ini jika belum ada
- Export/Import JSON backup (merge atau replace)
- Reset data dengan konfirmasi ketik "RESET"

## PWA
- Installable dari browser (manifest + service worker)
- Offline-first caching
- Standalone display, portrait orientation
- Theme color #4F6F52, background #DDEB9D
