# PRD: Portofolio Peta Kota Karier

Draft v1 · Salis Nizar Qomaruzaman · 26 Desember 2026

## Ringkasan dan tujuan

Rewrite portofolio lama (HTML, CSS, JS) di repo yang sama menjadi peta kota interaktif. Avatar Salis berpindah antar distrik, dan tiap distrik mewakili satu bagian karier.

Tujuannya:

- Mendukung semua peluang: remote, onsite, relokasi, dan freelance.
- Pengunjung paham siapa Salis dan project terkuatnya dalam waktu sekitar satu menit.
- Situsnya sendiri menjadi bukti kemampuan React dan Next.js.

Pengunjung utama adalah recruiter (butuh ringkas), technical interviewer (butuh detail teknis), dan calon klien (butuh bukti hasil).

## Konsep dan alur

Pengunjung tiba di gerbang kota, lalu menggeser atau memperbesar peta. Avatar bisa diseret ke distrik, atau distriknya diklik. Kartu info muncul, dan tombol **Enter** membuka halaman detail.

| Distrik | Isi | URL |
| --- | --- | --- |
| Balai Kota | Tentang saya | /about |
| Rumah Sakit | SIMRS | /hospital |
| Kawasan Kantor | HR System, Multimedia | /office |
| Area Parkir | MOC Park | /parking |
| Lab dan Kampus | Project pribadi dan skripsi | /lab |
| Jalur Bus | Pengalaman kerja | /journey |
| Bengkel | Skill | /workshop |
| Kantor Pos | Kontak | /contact |

**Quick view** (/quick) menyajikan seluruh isi dalam satu halaman biasa, dengan tombolnya selalu terlihat.

## Konten project

### Project kantor (cerita dan gambar tersamar, tanpa kode)

| Project | Isi yang ditampilkan |
| --- | --- |
| SIMRS | Disesuaikan untuk dua RS sesuai proses bisnis masing-masing; sekitar 40 modul ditangani; lebih dari 50 dan 100 pengguna bersamaan |
| Optimasi SIMRS | Mengurangi perulangan dan query ganda, serta memindahkan sebagian pemrosesan ke PHP agar beban database turun |
| MOC Park | Respons gate di bawah 20 ms, 4 lokasi |
| HR System | 50+ pelamar per lowongan, notifikasi otomatis, HR tinggal follow up |
| Multimedia | 1.000+ update konten selama sistem berjalan sekitar 2 tahun |

Nama RS tidak disebut. Cerita kantor ditulis secara umum, tanpa kode atau detail internal. Beberapa gambar boleh tampil untuk menunjukkan jobdesk: utamakan mockup ulang dengan data dummy. Jika memakai screenshot asli, nama, logo, dan data ditutup blok solid (bukan blur tipis), lalu gambar diekspor ulang sebelum masuk repo.

### Kandidat project pribadi (dari GitHub)

| Repo | Gambaran | Usulan |
| --- | --- | --- |
| testhub | Platform tryout dan asesmen | Unggulan; angka di README adalah target, bukan hasil |
| olshop (frontend dan backend) | Toko online React dan Express | Unggulan |
| tpa-almuhajirin | Sistem TPA berbasis Laravel | Unggulan, ditulis sebagai prototipe |
| skripsi | Rekomendasi mata kuliah dengan fuzzy logic | Project akademik |
| job\_portal\_api | API berbasis Go | Cadangan |

Repo simrs-salis bersifat publik. Sebelum ditautkan, pastikan tidak ada kode kantor, data pasien, atau kredensial di dalamnya, termasuk di file simrs.sql.

## Kebutuhan fungsional

**Wajib (v1)**

- Peta bisa digeser dan diperbesar dengan mouse dan sentuhan.
- Avatar bisa diseret atau berjalan ke distrik yang diklik.
- Tiap distrik punya URL sendiri yang bisa dibuka langsung.
- Quick view, unduh CV, serta tautan email, LinkedIn, dan GitHub.
- Bahasa Inggris sebagai default, Indonesia di /id.
- Mode gelap (dark mode) mengikuti pengaturan sistem, dengan tombol toggle dan penyimpanan pilihan.

Media tiap project pribadi fleksibel dan diatur lewat satu file data: ada URL demo, tampil tombol **Live demo**; ada screenshot dari lokal, tampil galeri; keduanya boleh sekaligus; jika kosong, tampil teks dan tautan repo saja.

**Nanti (v2)**

- Animasi suasana kota, pencarian lokasi, dan domain pribadi.

Di luar cakupan: Google Maps API, 3D, backend, database, dan form kontak.

## Desain dan teknis

- Gaya flat digital map buatan sendiri dengan SVG, tanpa meniru tampilan atau logo Google Maps.
- Di HP, kartu info muncul dari bawah.
- Next.js (static export), TypeScript, Tailwind, dan Motion.
- Deploy ke GitHub Pages lewat GitHub Actions. Jika nama repo tetap, atur basePath.

Avatar berupa karakter ilustrasi flat generik, ringan dan seragam dengan gaya peta.

**Target kualitas**

- Skor Lighthouse mobile minimal 90 untuk performa dan aksesibilitas.
- Konten utama tampil dalam 2,5 detik di jaringan mobile.
- Semua distrik bisa dicapai dengan keyboard, dan animasi mengikuti pengaturan reduced motion.

## Tahapan

1. Tag versi lama, buat branch rewrite, dan prototipe peta.
2. Halaman distrik dan Quick view.
3. Ilustrasi, bahasa Indonesia, dan tampilan HP.
4. Uji kualitas, lalu deploy.

Selesai jika semua fitur wajib berjalan dan target kualitas tercapai.

## Yang perlu disiapkan

- URL demo atau screenshot lokal tiap project pribadi, bisa menyusul tanpa menunda pembangunan.
- Perbarui CV: jumlah modul SIMRS disamakan menjadi sekitar 40 yang ditangani.
