# Design Spec: Peta Kota Karier

Draft v1 · Salis Nizar Qomaruzaman · 26 Desember 2026

## Arah desain

Peta kota flat yang tenang, dengan satu hal yang menonjol: avatar dan rute yang ia lalui. Gerbang kota berbentuk tugu sebagai sentuhan Yogyakarta. Tampilannya tidak meniru Google Maps.

## Tata letak kota

```
            [Bengkel]              [Lab & Kampus]
                |                        |
[Rumah Sakit]---+------[Balai Kota]------+---[Kawasan Kantor]
                |            |                      |
          [Kantor Pos]       |                [Area Parkir]
                         [Gerbang]

====o==========o===========o================o====  Jalur Bus
  Soko      Wesclic     Merapi      Indo Tekno Medic
```

Rumah Sakit dan Lab dibuat paling besar karena memuat cerita terkuat. Jalur Bus membentang di selatan, dibaca dari halte terlama ke terbaru.

Ukuran dunia peta 2400 × 1600 unit SVG. Zoom dibatasi 0,6x sampai 2x, dan geser tidak bisa keluar dari kota.

## Warna dan huruf

| Peran | Warna |
| --- | --- |
| Daratan | #E8EDE4 |
| Jalan dan kartu | #FFFFFF |
| Taman | #BFD8B8 |
| Air | #9CCBD9 |
| Teks dan garis | #1F2A37 |
| Rute, pin, dan tombol | #C2255C |

Huruf memakai **Overpass** untuk judul dan label peta, karena bernuansa rambu jalan. Teks panjang memakai **Source Sans 3**, minimal 16 px.

## Avatar dan interaksi

Avatar adalah karakter flat sederhana dengan tiga keadaan: diam, diangkat, dan berjalan.

| Aksi pengunjung | Respons |
| --- | --- |
| Klik atau ketuk distrik | Avatar berjalan mengikuti jalan, maksimal 1,5 detik, lalu kartu muncul |
| Seret avatar | Avatar terangkat, distrik tujuan tersorot |
| Lepas di distrik | Avatar mendarat dan kartu muncul |
| Lepas di luar distrik | Avatar pindah ke jalan terdekat |
| Seret area kosong | Peta bergeser |
| Cubit atau scroll | Zoom |
| Tab dan Enter | Pindah antar distrik dan membukanya |
| Escape | Menutup kartu |

Jika reduced motion aktif, avatar langsung berpindah tanpa animasi.

## Tampilan layar

**Desktop**

```
+--------------------------------------------------+
| Salis Nizar            [Quick view] [EN|ID] [CV] |
|                                      +---------+ |
|              PETA                    | Kartu   | |
|                                      | [Enter] | |
| [+][-]                               +---------+ |
+--------------------------------------------------+
```

**HP**

```
+----------------------+
| Salis    [Quick] [≡] |
|                      |
|         PETA         |
|----------------------|
| Nama distrik         |
| Ringkasan    [Enter] |
+----------------------+
```

Di HP, tombol bahasa dan CV ada di menu. Area sentuh minimal 44 px. Kunjungan pertama menampilkan satu petunjuk: seret avatar atau ketuk sebuah tempat.

## Kartu dan halaman detail

Kartu berisi nama distrik, satu kalimat ringkas, tag stack, dan tombol **Enter**.

Halaman detail berupa halaman biasa yang mudah dibaca: masalah, peran, solusi, stack, hasil, lalu media. Tombol **Back to map** mengembalikan avatar ke distrik terakhir.

Gambar project kantor mengikuti aturan penyamaran di PRD.
