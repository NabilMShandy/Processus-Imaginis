# Lab Citra

Aplikasi web untuk UAS **Pengolahan Citra Digital**. Lab Citra memakai JavaScript dan HTML5 Canvas untuk mengolah gambar, membandingkan hasil dengan citra asli, dan membaca perubahan pada histogram.

**NPM 2517051032** · Fitur pilihan **Morfologi Citra**, sesuai digit terakhir **2**.

## 🚀 Mulai cepat

1. Unduh atau salin seluruh repo. Pertahankan folder `css/` dan `js/` di samping `index.html`.
2. Buka [index.html](index.html) di browser. Aplikasi berjalan tanpa instalasi dan tanpa server.
3. Gunakan foto bawaan, pilih salah satu **Citra contoh**, atau klik **Buka gambar**.
4. Pilih kategori dan metode. Hasil dan histogram diperbarui otomatis saat metode atau parameter berubah, termasuk ketika slider digeser.
5. Klik citra untuk melihat koordinat dan nilai piksel. Klik **Unduh PNG** untuk menyimpan hasil yang sedang ditampilkan.

Setiap operasi dimulai dari **Citra A**. Aritmetika dua citra, AND, OR, XOR, dan Histogram Matching membutuhkan **Citra B**. Klik **Buka gambar B** atau **Pakai contoh**. Untuk operasi seposisi, ukuran B disamakan dengan A menggunakan *nearest neighbor*. Untuk Histogram Matching, ukuran referensi boleh berbeda.

## 🧰 Fitur

| Menu | Metode |
| --- | --- |
| 🎨 **Konversi Warna** | RGB ke Grayscale (luminance atau rata-rata), Biner, HSV, dan YCbCr. |
| 🧮 **Operasi Piksel** | **Aritmetika** — Penjumlahan, Pengurangan, Perkalian, Pembagian.<br>**Logika** — AND, OR, NOT, XOR.<br>**Intensitas** — Brightness, Contrast, Image Negative.<br>**Ambang** — Global Thresholding, Adaptive Thresholding. |
| 📊 **Histogram Citra** | Histogram Grayscale, RGB, dan Normalisasi. Pengolahan lewat Histogram Matching dan Histogram Stretching. |
| 📐 **Transformasi Geometri** | Translasi, Rotasi, Scaling, dan Flipping. Matriks transformasi tampil di panel **Cara kerja**. |
| 🧩 **Morfologi Citra** | Erosion, Dilation, Opening, dan Closing dibandingkan dengan satu SE **Square 3×3**. |
| 📦 **Kompresi Lossless** | Bonus RLE dan Huffman. Tabel menampilkan ukuran hasil beserta header, rasio, penghematan, dan verifikasi hasil decoding. |

## 🔬 Percobaan singkat

| Tujuan | Langkah | Yang diamati |
| --- | --- | --- |
| Membandingkan ambang global dan lokal | Pilih **Pencahayaan tidak merata**. Bandingkan Global **T = 128** dengan Adaptive **15×15, C = 7**. | Ambang lokal membantu mempertahankan pola pada area yang pencahayaannya berbeda. |
| Memperluas rentang intensitas | Pilih **Citra kontras rendah** → **Histogram Stretching**. | Rentang contoh melebar dari **98–150** menjadi **0–255**. |
| Mencocokkan distribusi | Pilih **Danau dan pegunungan** → **Histogram Matching** → **Pakai contoh** pada citra referensi. | Bandingkan grafik citra asli, hasil, dan referensi. Sumbu X menunjukkan intensitas dan sumbu Y probabilitas dalam persen. |
| Membandingkan kompresi | Buka **Kompresi Lossless**. Coba **Objek biner dengan derau**, lalu **Danau dan pegunungan**. | Bandingkan ukuran RLE dan Huffman serta status decoding. Penghematan negatif berarti hasil lebih besar daripada RGBA mentah. |

### 🧩 Contoh hasil morfologi

Pilih **Objek biner dengan derau**, ambang **128**, dan warna objek **Terang**. Semua operasi memakai citra biner awal dan SE **Square 3×3** yang sama. Klik nama operasi untuk melihat hasilnya lebih besar di panel **Hasil**.

| Citra | Piksel objek | Selisih dari awal | Perubahan bentuk |
| --- | ---: | ---: | --- |
| Biner awal | 1.625 | 0 | Titik putih, lubang hitam, dan celah terlihat. |
| Erosion | 1.331 | −294 | Objek menyusut dan titik putih kecil hilang. |
| Dilation | 1.977 | +352 | Objek dan titik putih melebar. |
| Opening | 1.615 | −10 | Titik putih kecil hilang, bentuk besar yang bertahan mengembang kembali. |
| Closing | 1.683 | +58 | Lubang hitam dan celah kecil tertutup. |

Selama pemrosesan morfologi, objek disimpan sebagai `1` dan latar sebagai `0`. Nilai `1` ditampilkan putih. Di luar batas citra dianggap latar belakang.

## 📁 Struktur repo

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── algoritma.js
│   ├── foto-contoh.js
│   ├── kompresi.js
│   └── script.js
├── Lab Citra - Demo UAS (Catatan Kaki).pptx
├── Narasi Video.md
└── README.md
```

| File | Isi |
| --- | --- |
| [index.html](index.html) dan [css/style.css](css/style.css) | Antarmuka, pratinjau citra, dan tampilan grafik. |
| [js/script.js](js/script.js) | Pemilihan metode, pemuatan gambar, kontrol parameter, dan pembaruan tampilan. |
| [js/algoritma.js](js/algoritma.js) | Logika pengolahan citra. Mulai dari `luminance()`, `ambangBiner()`, `histogram()`, dan `bandingkanMorfologi()`. |
| [js/kompresi.js](js/kompresi.js) | Encoding, decoding, dan verifikasi byte untuk RLE dan Huffman. |
| [js/foto-contoh.js](js/foto-contoh.js) | Data foto bawaan agar dapat dimuat langsung dari folder lokal. |

## 📚 Dasar teori dan bahan presentasi

Panel **Cara kerja** menampilkan rumus dan penjelasan sesuai metode yang dipilih. Acuan praktikum meliputi **Pertemuan 2–4** untuk Canvas dan konversi warna, **Pertemuan 5** untuk operasi intensitas, **Pertemuan 7** untuk geometri, **Pertemuan 11** untuk morfologi, **Pertemuan 12** untuk segmentasi, dan **Praktikum 13** untuk *contrast stretching* serta konsep CDF.

- 📑 [PPT Demo UAS dengan Catatan Kaki](Lab%20Citra%20-%20Demo%20UAS%20%28Catatan%20Kaki%29.pptx) memuat teori, sitasi, tangkapan layar, hasil uji, dan **Catatan Pembicara** untuk latihan demo.
- 🎙️ [Naskah narasi video](Narasi%20Video.md) memuat urutan pembahasan serta contoh penjelasan teori dan hasil.

Foto contoh Danau Moraine oleh Gorgo, domain publik. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg)
