# Lab Citra

Aplikasi web Pengolahan Citra Digital untuk proyek UAS NPM **2517051032**. Digit terakhir **2** menentukan fitur pilihan **Morfologi Citra**.

## Menjalankan aplikasi

1. Klik ganda `index.html` dan buka dengan Edge, Chrome, atau Firefox versi terbaru. JavaScript dan Canvas berjalan di browser tanpa instalasi.
2. Gunakan foto awal, pilih **Citra contoh**, atau klik **Buka gambar**. Gambar dengan sisi terpanjang di atas 1.200 piksel diperkecil secara proporsional. Bagian transparan pada gambar masukan dikompositkan di atas hitam.
3. Pilih kategori dan metode. Hasil diperbarui otomatis saat metode atau parameter berubah. Operasi selalu dimulai dari Citra A. Klik pratinjau untuk membaca nilai piksel. **Unduh PNG** menyimpan pratinjau hasil.
4. Untuk penjumlahan, pengurangan, perkalian, pembagian, AND, OR, XOR, dan histogram matching, isi **Citra B** melalui unggahan atau **Pakai contoh**. Operasi seposisi memakai nearest neighbor untuk menyamakan ukuran B dengan A. Histogram matching menerima referensi dengan ukuran berbeda.

## Fitur dan percobaan

| Bagian | Fitur | Percobaan |
| --- | --- | --- |
| Konversi Warna | Grayscale luminance dan rata-rata, Biner, HSV, YCbCr | Klik piksel untuk melihat RGB. Saat HSV atau YCbCr aktif, inspektor juga membaca nilai asal ketiga komponennya. Pilih kanal untuk melihat petanya sebagai intensitas. |
| Operasi Piksel | Penjumlahan, pengurangan, perkalian, pembagian, AND, OR, NOT, XOR | Gunakan contoh masker sebagai B. Kanal hitam bernilai 0, kanal putih 255. Untuk bagian putih pada B, perkalian mempertahankan A. Pembagian mendefinisikan hasil 0 jika B = 0. |
| Operasi Piksel | Brightness, Contrast, Image Negative, Global dan Adaptive Thresholding | Pakai **Pencahayaan tidak merata**. Untuk mengulang demo video, bandingkan global T = 128 dengan adaptive mean setelah mengatur jendela ke 15 × 15 dan C ke 7. |
| Histogram Citra | Grayscale, RGB, normalisasi, matching, stretching | Coba **Citra kontras rendah** untuk stretching. Untuk matching, mulai dari foto dan pakai contoh Citra B. Amati perubahan pada grafik probabilitas sebelum dan sesudah. |
| Transformasi Geometri | Translasi, rotasi, scaling, flipping | Coba rotasi +30° dan periksa matriks. Ukuran kanvas tetap. Pemetaan mundur dan nearest neighbor menentukan piksel sumber. Area tanpa padanan transparan. |
| Morfologi Citra | Erosion, Dilation, Opening, Closing dengan Square 3×3 | Pilih **Objek biner dengan derau** dan bandingkan kelima citra. Klik judul salah satu hasil untuk menampilkannya di panel hasil dan mengunduhnya. |
| Bonus | RLE dan Huffman lossless | Coba citra biner dan foto. Bandingkan ukuran aktual data terenkode beserta header dengan RGBA mentah, lalu baca verifikasi hasil decode. |

Konversi **Biner** memakai `gray ≥ T` sesuai Pertemuan 4. **Global Thresholding** memakai `gray > T` sesuai Pertemuan 12. Untuk citra biner morfologi, piksel foreground ditampilkan putih. Jika opsi **Gelap** dipilih, intensitas di bawah T menjadi foreground. Di luar batas citra dianggap latar belakang selama operasi morfologi.

### Hasil contoh morfologi

Pakai satu gambar, ambang 128, objek terang, dan SE yang sama. Erosion memperkecil objek besar sekaligus menghilangkan titik putih. Dilation menebalkan objek dan memperbesar titik putih. Opening menghilangkan titik derau dan mengembalikan ukuran bagian objek yang bertahan. Closing mengisi lubang 2×2 dan menjembatani celah sempit pada dua persegi panjang berdekatan. Periksa bentuk serta jumlah piksel objek di bawah tiap hasil. Efek pada luas objek bisa berbeda jika objek menyentuh tepi citra.

| Citra | Piksel objek | Perubahan dari awal |
| --- | ---: | ---: |
| Biner awal | 1.625 | 0 |
| Erosion | 1.331 | −294 |
| Dilation | 1.977 | +352 |
| Opening | 1.615 | −10 |
| Closing | 1.683 | +58 |

## Membaca kode dan modul

- `index.html` mendefinisikan formulir, Canvas, panel histogram, dan pratinjau.
- `script.js` memasang event, membaca data menggunakan `getImageData()`, memilih metode, dan menampilkan hasil menggunakan `putImageData()`.
- `algoritma.js` berisi fungsi pengolahan. Mulai dari `luminance()`, lalu ikuti `ambangBiner()`, `operasiPiksel()`, `histogram()`, `transformasi()`, dan `bandingkanMorfologi()`. Pada RGBA, indeks R piksel `(x, y)` adalah `4 * (y * lebar + x)`. Tiga elemen sesudahnya adalah G, B, dan alpha.
- `kompresi.js` menyimpan encoder dan decoder untuk kedua metode bonus. RLE memecah run di atas 255 byte. Huffman menyimpan frekuensi simbol yang muncul, menemukan kode dari pohon, dan mengemas kode menjadi bit. Kedua decoder dipakai untuk memverifikasi semua byte satu per satu.
- `style.css` mengatur tampilan dan tata letak layar kecil.
- `foto-contoh.js` menyimpan foto sebagai data URL agar Canvas bisa mengolahnya saat halaman dibuka langsung dari folder lokal.

### Kesesuaian dengan modul

- **Pertemuan 2.pdf–Pertemuan 4.pdf** menjadi acuan Canvas, urutan RGBA, grayscale, dan konversi biner. Konversi kanal YCbCr ditambahkan untuk memenuhi ketentuan UAS.
- **Pertemuan 5.pdf** menjadi acuan brightness, contrast, dan negative. Aritmetika dua citra dan logika bitwise melengkapi operasi piksel sesuai ketentuan UAS.
- **Pertemuan 7.pdf** menjadi acuan matriks, pemetaan mundur, dan nearest neighbor. Titik tengah indeks piksel adalah `(ukuran − 1) / 2`.
- **Pertemuan 11.pdf** menjadi acuan SE Square 3×3. Program menyimpan latar sebagai 0 dan objek sebagai 1, lalu memetakan 1 ke nilai 255 saat menampilkan hasil.
- **Pertemuan 12.pdf** menjadi acuan Global Thresholding, Adaptive Mean Thresholding, dan ruang warna HSV. Adaptive mean menjumlahkan piksel sekitar lewat perulangan langsung, dengan jendela awal 5×5 dan C = 5 sesuai contoh modul. Aplikasi menyediakan jendela ganjil 3×3 sampai 21×21 agar perulangan langsung tetap praktis.
- **Praktikum 13.pdf** menjadi acuan histogram stretching dengan tabel pemetaan intensitas. Histogram Matching memakai dua CDF, yaitu dari citra asli dan referensi, sebagai perluasan materi CDF yang digunakan pada histogram equalization di modul.

[Foto Moraine Lake oleh Gorgo, domain publik](https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg)

## Video

[Video Penjelasan Lab Citra.mp4](Video%20Penjelasan%20Lab%20Citra.mp4) berdurasi 4 menit 48 detik dan memakai catatan teori serta tangkapan layar aplikasi. Video contoh ini tanpa audio. [Narasi Video.md](Narasi%20Video.md) memuat urutan demo, rumus, dan analisis sebagai bahan rekaman dengan suara Anda sendiri.
