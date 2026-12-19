# Panduan Membuat File APK dari GitHub

Aplikasi **CeriaMu Kelas 2** sudah dilengkapi konfigurasi **Capacitor Android** dan **GitHub Actions** agar file `.apk` bisa dibuat otomatis di GitHub tanpa perlu memasang Android Studio di laptop.

## Langkah 1: Push Aplikasi ke GitHub
1. Klik tombol GitHub yang muncul di chat untuk menghubungkan dan mengunggah proyek ini ke repositori GitHub Anda.
2. Pastikan file `.github/workflows/build-apk.yml` dan `capacitor.config.json` ikut terunggah.

## Langkah 2: Jalankan Build APK
1. Buka repositori GitHub Anda di browser.
2. Pilih tab **Actions**.
3. Workflow **Build Android APK** akan berjalan otomatis setiap kali Anda push ke branch `main`/`master`.
4. Jika belum jalan otomatis, klik **Build Android APK** di sebelah kiri → klik **Run workflow**.
5. Tunggu sekitar 3–5 menit sampai muncul tanda centang hijau.

## Langkah 3: Unduh dan Pasang APK di HP / Tablet
1. Klik hasil workflow yang sudah selesai (centang hijau).
2. Gulir ke bagian **Artifacts**.
3. Klik **CeriaMu-Kelas-2-APK** untuk mengunduh file `.zip`, lalu ekstrak untuk mendapatkan **`CeriaMu-Kelas-2.apk`**.
4. Salin file APK ke HP atau tablet Android, lalu ketuk untuk memasang (izinkan *Install from unknown sources / Sumber tidak dikenal* jika diminta).

> Catatan: APK yang dihasilkan adalah **Debug APK** siap pasang untuk penggunaan pribadi, sekolah, atau uji coba di HP/tablet.
