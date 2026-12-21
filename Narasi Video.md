# Narasi video Lab Citra

Durasi acuan **4 menit 48 detik**. Teks berikut dapat dibaca sambil merekam layar dan dijelaskan kembali dengan hasil percobaan Anda sendiri.

## 00:00–00:16 · Alur aplikasi

**Di layar** — Buka `index.html`, tunjukkan Citra Asli, Hasil, Pengaturan, dan Cara Kerja.

**Narasi** — “Ini Lab Citra, proyek Pengolahan Citra Digital untuk NPM 2517051032. Gambar dimuat ke HTML5 Canvas. JavaScript membaca setiap piksel sebagai empat byte RGBA. Fungsi pengolahan membuat ImageData hasil, lalu Canvas menampilkannya. Saya akan mencoba beberapa gambar dan melihat perubahan piksel, histogram, dan bentuk objek.”

## 00:16–00:39 · Grayscale, thresholding, HSV, dan YCbCr

**Di layar** — Ubah luminance ke rata-rata, terapkan Biner, lalu pilih kanal pada HSV dan YCbCr. Klik citra untuk memeriksa nilai komponen.

**Narasi** — “Pada grayscale luminance, bobot hijau paling besar, yaitu 0,587. Piksel merah murni menjadi 76 pada luminance dan 85 pada rata-rata. Pada konversi biner, intensitas yang sama dengan atau melebihi ambang menjadi putih. HSV memisahkan sudut warna, kejenuhan, dan value. YCbCr menyimpan kecerahan di Y dan selisih warna di Cb serta Cr. Tiap kanal dapat divisualisasikan dalam skala abu-abu, sementara inspektor menampilkan angka aslinya.”

## 00:39–01:02 · Aritmetika dua citra

**Di layar** — Gunakan foto sebagai A dan contoh masker sebagai B. Jalankan penjumlahan, pengurangan, perkalian, dan pembagian. Buka `operasiPiksel()` jika merekam sendiri.

**Narasi** — “Kanal pada posisi yang sama dihitung secara independen. Untuk A 190 dan B 80, penjumlahan menjadi 255 karena hasil 270 dipotong. Pengurangan memberi 110. Perkalian memberi sekitar 60 karena B dibagi 255 terlebih dahulu. Pada pembagian, hasilnya dipotong ke 255, dan pembagi nol menghasilkan 0. Pada masker putih, faktor perkalian menjadi satu sehingga piksel A dipertahankan.”

## 01:02–01:24 · Logika dan intensitas

**Di layar** — Gunakan masker yang sama untuk AND, OR, XOR, dan NOT. Terapkan Brightness +40, Contrast 1,5, dan Image Negative pada foto.

**Narasi** — “Operasi logika berlaku per bit 8-bit. AND mempertahankan bit yang sama-sama aktif, OR mengambil bit aktif dari salah satu masukan, dan XOR menandai bit yang berbeda. NOT membalik semua bit dan memberi angka yang sama dengan negatif citra. Brightness menambah offset ke setiap kanal. Contrast memperbesar jarak dari nilai 128 jika faktornya di atas satu.”

## 01:24–01:48 · Global dan Adaptive Thresholding

**Di layar** — Pilih **Pencahayaan tidak merata**. Bandingkan hasil Global T 128 dengan Adaptive jendela 15 × 15, C 7.

**Narasi** — “Global menggunakan satu ambang untuk seluruh gambar. Akibatnya sisi gelap bisa menjadi hitam bersama detail yang ingin kita baca. Adaptive Mean memakai rata-rata tetangga dikurangi C. Pada contoh ini ambang turut berubah dari sisi gelap ke sisi terang, sehingga beberapa garis lebih terlihat. Saat piksel berada di tepi, jendela memakai nilai dari piksel tepi terdekat.”

## 01:48–02:10 · Analisis histogram

**Di layar** — Kembalikan foto, lalu buka Histogram Grayscale, Histogram RGB, dan Histogram Normalisasi.

**Narasi** — “Histogram grayscale menghitung jumlah piksel untuk intensitas nol sampai 255. Histogram RGB menghitung distribusi merah, hijau, dan biru secara terpisah. Histogram normalisasi membagi tiap frekuensi dengan jumlah piksel, sehingga total probabilitasnya satu. Karena sudah menjadi proporsi, distribusi dari citra berbeda ukuran bisa dibandingkan.”

## 02:10–02:33 · Matching dan Stretching

**Di layar** — Terapkan Matching pada foto dengan contoh Citra B. Gunakan **Citra kontras rendah** untuk Stretching.

**Narasi** — “Matching mencari intensitas pada Citra B dengan probabilitas kumulatif paling dekat dengan intensitas sumber. Karena nilai piksel diskret, kurva hasil hanya mendekati kurva referensi. Stretching memakai intensitas minimum dan maksimum citra sendiri. Minimum pindah ke nol, maksimum ke 255, dan nilai tengah digeser secara linear. Amati teks dan garis menjadi lebih mudah dibedakan.”

## 02:33–02:56 · Transformasi geometri

**Di layar** — Terapkan translasi +40/+25, rotasi +30°, scaling 1,3×, dan flipping horizontal. Perlihatkan matriks.

**Narasi** — “Translasi memindahkan objek, rotasi memutar dari pusat, scaling mengubah ukuran objek, dan flipping membalik sumbu yang dipilih. Program membaca setiap posisi tujuan, lalu memakai matriks invers untuk mencari posisi sumber. Koordinat dibulatkan dengan nearest neighbor. Kanvas tetap berukuran sama, sehingga sebagian hasil bisa terpotong dan area tanpa padanan menjadi transparan.”

## 02:56–03:18 · SE Square 3×3 dan citra acuan

**Di layar** — Pilih **Morfologi Citra** dan contoh objek biner dengan derau. Objek terang, ambang 128. Tunjukkan titik putih, dua lubang, dan celah.

**Narasi** — “Digit akhir NPM saya dua, sehingga fitur pilihan adalah morfologi citra. Saya memakai satu SE Square 3×3 dengan sembilan posisi aktif sebagai pembanding yang konsisten. Piksel objek ditampilkan putih, latar hitam. Perhatikan titik derau yang terpisah, dua lubang kecil di dalam objek, dan celah sempit antara dua bentuk.”

## 03:18–03:42 · Erosion dan Dilation

**Di layar** — Bandingkan citra biner awal dengan Erosion dan Dilation. Baca jumlah piksel objek pada kartu.

**Narasi** — “Pada Erosion, piksel hasil menjadi putih jika kesembilan posisi aktif menutupi objek. Objek menipis dan titik kecil hilang. Pada Dilation, satu posisi aktif yang mengenai objek sudah cukup. Objek melebar, dan titik putih juga ikut membesar. Jumlah piksel membantu mengukur perubahan, sedangkan gambar memperlihatkan bagian mana yang berubah.”

## 03:42–04:05 · Opening dan Closing

**Di layar** — Bandingkan Opening dengan Closing. Klik salah satu judul hasil agar tampil lebih besar di panel Hasil.

**Narasi** — “Opening menjalankan Erosion lalu Dilation. Pada contoh ini, titik gangguan hilang dan objek besar yang bertahan tumbuh kembali. Closing membalik urutannya. Lubang dan celah sempit tertutup pada tahap dilasi, lalu erosi mengurangi penebalan di tepi luar. Karena tujuan operasinya berbeda, saya memilih opening untuk derau putih kecil dan closing untuk celah hitam kecil.”

## 04:05–04:32 · Bonus RLE dan Huffman

**Di layar** — Buka **Kompresi Lossless**, mulai dari citra biner lalu ulangi pada foto. Tunjukkan tabel ukuran, penghematan, dan hasil decoding.

**Narasi** — “RLE menyimpan panjang run dan nilai byte. Huffman memberi kode pendek kepada simbol yang sering muncul, lalu mengemas kode dalam bit. Kedua metode mengodekan urutan RGBA yang sama, dan ukuran tabel sudah mencakup header. Penghematan negatif berarti data membesar. Setelah decoding, aplikasi membandingkan semua byte dengan sumber. Jika semuanya sama, rekonstruksi lossless berhasil.”

## 04:32–04:48 · Kesimpulan

**Di layar** — Kembali ke pratinjau dan tunjukkan **Unduh PNG** atau perbandingan morfologi.

**Narasi** — “Setiap metode menjawab pertanyaan berbeda, mulai dari warna dan intensitas hingga posisi dan bentuk objek. Untuk morfologi, pembandingan bermakna karena Citra Biner awal dan SE-nya sama. Piksel, histogram, dan jumlah area saya gunakan bersama untuk menjelaskan hasil pengolahan.”
