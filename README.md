# Portofolio Thufail Bima Putra Raditya

Situs statis (HTML/CSS/JS), tanpa build step.

## Edit isi
Semua konten ada di `js/data.js`. Tambah proyek/sertifikat/magang dengan menambah objek baru di sana.

## Cek lokal
`npx serve .` lalu buka alamat yang muncul (atau buka index.html langsung).

## Deploy ke Vercel
1. Upload folder ini ke repo GitHub.
2. Di vercel.com: Add New > Project > pilih repo.
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan. Klik Deploy.

Atau lewat CLI: `npm i -g vercel` lalu jalankan `vercel --prod` di folder ini.
