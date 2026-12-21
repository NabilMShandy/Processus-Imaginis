const kategori = {
    warna: ['Konversi Warna', 'Ubah representasi warna dan amati setiap kanal pada citra.', [
        ['RGB ke Grayscale', [['grayscale', 'Grayscale'], ['biner', 'Biner (Thresholding)']]],
        ['Ruang warna', [['hsv', 'RGB ke HSV'], ['ycbcr', 'RGB ke YCbCr']]],
    ]],
    piksel: ['Operasi Piksel', 'Hitung nilai baru pada setiap posisi piksel, atau segmentasikan citra dengan nilai ambang.', [
        ['Aritmetika', [['tambah', 'Penjumlahan'], ['kurang', 'Pengurangan'], ['kali', 'Perkalian'], ['bagi', 'Pembagian']]],
        ['Logika bitwise', [['and', 'AND'], ['or', 'OR'], ['not', 'NOT'], ['xor', 'XOR']]],
        ['Intensitas', [['brightness', 'Brightness'], ['contrast', 'Contrast'], ['negative', 'Image Negative']]],
        ['Ambang', [['global', 'Global Thresholding'], ['adaptif', 'Adaptive Thresholding']]],
    ]],
    histogram: ['Histogram Citra', 'Amati distribusi intensitas dan bandingkan perubahan sebelum dan sesudah pengolahan.', [
        ['Analisis', [['histAbu', 'Histogram Grayscale'], ['histRgb', 'Histogram RGB'], ['histNormal', 'Histogram Normalisasi']]],
        ['Pengolahan', [['matching', 'Histogram Matching'], ['stretching', 'Histogram Stretching']]],
    ]],
    geometri: ['Transformasi Geometri', 'Amati perpindahan posisi piksel dan matriks transformasinya.', [
        ['Transformasi', [['translasi', 'Translasi'], ['rotasi', 'Rotasi'], ['scaling', 'Scaling'], ['flipping', 'Flipping']]],
    ]],
    morfologi: ['Morfologi Citra', 'Bandingkan Erosion, Dilation, Opening, dan Closing dengan SE Square 3×3 yang sama.', [
        ['Structuring Element', [['morfologi', 'Square 3×3 · Semua operasi']]],
    ]],
    kompresi: ['Kompresi Lossless', 'Bandingkan ukuran RLE dan Huffman serta periksa kesamaan piksel setelah decoding.', [
        ['Pemampatan lossless', [['kompresi', 'RLE dan Huffman']]],
    ]],
};

const teoriMetode = {
    grayscale: ['Y = 0.299R + 0.587G + 0.114B\nRata-rata = (R + G + B) / 3', 'Luminance memberi bobot terbesar pada kanal hijau. Mode rata-rata memberi bobot yang sama pada ketiga kanal.', 'Pertemuan 4 · Konversi Warna'],
    biner: ['hasil = 255 jika Y ≥ T, selain itu 0', 'Naikkan T untuk mengurangi area putih. Piksel yang sama dengan ambang termasuk putih.', 'Pertemuan 4 · Binerisasi'],
    hsv: ['V = maks(R′, G′, B′)\nS = (maks − min) / maks jika maks > 0\nH = sudut 0–360° menurut kanal maksimum', 'Pilih satu kanal untuk ditampilkan sebagai intensitas 0–255. Kanal H memetakan sudut warna, S memetakan kejenuhan, dan V memetakan nilai maksimum. Klik citra untuk membaca ketiganya.', 'Pertemuan 12.pdf (ruang warna HSV)'],
    ycbcr: ['Y = 0.299R + 0.587G + 0.114B\nCb = 128 + (B − Y) / 1.772\nCr = 128 + (R − Y) / 1.402', 'Y menyimpan kecerahan. Cb dan Cr menunjukkan perbedaan warna biru dan merah terhadap Y. Warna netral memiliki Cb dan Cr sekitar 128.', 'Pengembangan konversi warna · BT.601 rentang penuh'],
    tambah: ['g = clamp(A + B)', 'Jumlahkan setiap kanal seposisi. Nilai di atas 255 dipotong, sehingga bagian yang sangat terang dapat kehilangan detail.', 'Pengembangan operasi titik · Pertemuan 5'],
    kurang: ['g = clamp(A − B)', 'Kurangi kanal A dengan kanal B di posisi yang sama. Perbedaan negatif menjadi 0.', 'Pengembangan operasi titik · Pertemuan 5'],
    kali: ['g = round(A × B / 255)', 'Normalisasi B ke 0–1 membuat perkalian bekerja sebagai masker intensitas. B = 255 mempertahankan A.', 'Pengembangan operasi titik · Pertemuan 5'],
    bagi: ['g = clamp(round(255 × A / B))\ng = 0 jika B = 0', 'Pembagian memakai B sebagai faktor dalam skala 0–1. Hasil di atas 255 dipotong. Pembagi nol menghasilkan piksel kanal 0.', 'Pengembangan operasi titik · Pertemuan 5'],
    and: ['g = A & B', 'Setiap bit bernilai 1 hanya jika kedua bit masukan bernilai 1. Pada citra biner, ini setara irisan objek.', 'Pengembangan operasi titik · Pertemuan 5'],
    or: ['g = A | B', 'Setiap bit bernilai 1 jika minimal satu bit masukan bernilai 1. Pada citra biner, ini setara gabungan objek.', 'Pengembangan operasi titik · Pertemuan 5'],
    not: ['g = (~A) & 255', 'Balik setiap bit kanal 8-bit. Untuk data 0–255, hasilnya sama dengan Image Negative.', 'Pengembangan operasi titik · Pertemuan 5'],
    xor: ['g = A ^ B', 'Setiap bit bernilai 1 saat kedua bit berbeda. Pada citra biner, area yang sama menghasilkan hitam.', 'Pengembangan operasi titik · Pertemuan 5'],
    brightness: ['g = clamp(A + offset)', 'Offset positif menggeser intensitas ke arah terang. Nilai di luar rentang 0–255 dipotong.', 'Pertemuan 5 · Operasi Pixel'],
    contrast: ['g = clamp((A − 128) × C + 128)', 'Faktor lebih besar dari 1 menjauhkan nilai dari 128. Faktor antara 0 dan 1 mendekatkan nilai ke 128.', 'Pertemuan 5.pdf dan Praktikum 13.pdf'],
    negative: ['g = 255 − A', 'Intensitas rendah menjadi tinggi dan intensitas tinggi menjadi rendah pada masing-masing kanal RGB.', 'Pertemuan 5 · Operasi Pixel'],
    global: ['hasil = 255 jika Y > T, selain itu 0', 'Satu ambang dipakai untuk semua posisi. Sesuai Pertemuan 12, nilai yang sama dengan T menjadi hitam.', 'Pertemuan 12.pdf'],
    adaptif: ['T(x, y) = rata-rata jendela k×k − C\nhasil = 255 jika Y > T(x, y)', 'Program menjumlahkan piksel dalam jendela di sekitar setiap piksel. Di luar gambar, koordinat dibatasi ke piksel tepi terdekat. Jendela harus ganjil agar piksel pusat berada di tengah.', 'Pertemuan 12.pdf'],
    histAbu: ['h(i) = jumlah piksel dengan Y = i', 'Puncak menunjukkan intensitas yang sering muncul. Nilai 0 berada di kiri dan 255 berada di kanan.', 'Pertemuan 12.pdf'],
    histRgb: ['hᵣ(i), h𝓰(i), hᵦ(i) untuk i = 0–255', 'Masing-masing kanal memiliki 256 bin dan digambar pada panel sendiri. Bandingkan tinggi puncak antar kanal dengan membaca angka pada sumbu frekuensinya.', 'Pengembangan analisis histogram'],
    histNormal: ['p(i) = h(i) / N\nΣ p(i) = 1', 'Frekuensi relatif dapat dibandingkan pada dua citra yang jumlah pikselnya berbeda. Sumbu vertikal menunjukkan persentase.', 'Pertemuan 12.pdf'],
    matching: ['g(i) = arg minⱼ |CDFₐ(i) − CDFᵦ(j)|', 'Hitung CDF grayscale sumber dan referensi. Tiap intensitas sumber dipetakan ke intensitas referensi dengan CDF terdekat. Hasil dapat berbeda dari target karena intensitas diskret.', 'Perluasan konsep CDF dari Praktikum 13.pdf'],
    stretching: ['g = 255 × (Y − min) / (max − min)', 'Nilai minimum dipetakan ke 0 dan maksimum ke 255. Jika min sama dengan max, intensitas dipertahankan.', 'Praktikum 13.pdf'],
    translasi: ['x′ = x + Tx\ny′ = y + Ty', 'Tx positif menggeser ke kanan dan Ty positif ke bawah. Kanvas tetap berukuran sama. Area yang ditinggalkan transparan.', 'Pertemuan 7 · Transformasi Geometri'],
    rotasi: ['x′ = cos θ · x − sin θ · y\ny′ = sin θ · x + cos θ · y', 'Rumus bekerja relatif terhadap pusat citra. Karena sumbu Y Canvas mengarah ke bawah, sudut positif terlihat berputar searah jarum jam.', 'Pertemuan 7 · Transformasi Geometri'],
    scaling: ['x′ = Sx · x\ny′ = Sy · y', 'Perbesar atau perkecil relatif terhadap pusat dengan nearest neighbor. Ukuran kanvas tetap, sehingga bagian yang keluar terpotong.', 'Pertemuan 7 · Transformasi Geometri'],
    flipping: ['Horizontal · x′ = lebar − 1 − x\nVertikal · y′ = tinggi − 1 − y', 'Horizontal menukar sisi kiri dan kanan. Vertikal menukar sisi atas dan bawah.', 'Pertemuan 7 · Refleksi'],
    morfologi: ['SE = [1 1 1; 1 1 1; 1 1 1]\nOpening = dilasi(erosi(A))\nClosing = erosi(dilasi(A))', 'Citra biner memakai 0 untuk latar dan 1 untuk objek. Erosi mempertahankan piksel jika semua sembilan posisi berisi objek. Dilasi cukup membutuhkan satu posisi berisi objek.', 'Pertemuan 11.pdf'],
    kompresi: ['RLE · pasangan panjang run dan nilai\nHuffman · kode bit prefix menurut frekuensi', 'Kedua metode memakai byte RGBA yang sama. RLE cocok saat byte identik berurutan. Huffman memberi kode pendek pada byte yang lebih sering muncul. Ukuran mencakup header.', 'Bonus · Pemampatan citra lossless'],
};

const metodeDuaCitra = new Set(['tambah', 'kurang', 'kali', 'bagi', 'and', 'or', 'xor', 'matching']);
const namaMorfologi = { biner: 'Biner awal', erosi: 'Erosion', dilasi: 'Dilation', opening: 'Opening', closing: 'Closing' };
const ambangDefault = ['ambang', 'Ambang (T)', 0, 255, 1, 128];
const parameterMetode = {
    grayscale: [['metode', 'Perhitungan', [['luminance', 'Luminance (BT.601)'], ['rata', 'Rata-rata RGB']]]],
    biner: [ambangDefault],
    hsv: [['kanal', 'Kanal HSV', [['0', 'H · Hue'], ['1', 'S · Saturation'], ['2', 'V · Value']]]],
    ycbcr: [['kanal', 'Kanal YCbCr', [['0', 'Y · Luma'], ['1', 'Cb · Krominansi biru'], ['2', 'Cr · Krominansi merah']]]],
    brightness: [['nilai', 'Offset', -255, 255, 1, 40]],
    contrast: [['nilai', 'Faktor kontras', 0.1, 3, 0.1, 1.5]],
    global: [ambangDefault],
    adaptif: [['blok', 'Ukuran jendela (ganjil)', 3, 21, 2, 5], ['c', 'Konstanta C', -50, 50, 1, 5]],
    translasi: [['a', 'Tx (piksel)', -1200, 1200, 1, 40], ['b', 'Ty (piksel)', -1200, 1200, 1, 25]],
    rotasi: [['a', 'Sudut (derajat)', -360, 360, 1, 30]],
    scaling: [['a', 'Faktor Sx', 0.1, 5, 0.1, 1.3], ['b', 'Faktor Sy', 0.1, 5, 0.1, 1.3]],
    flipping: [['a', 'Arah', [['horizontal', 'Horizontal'], ['vertikal', 'Vertikal'], ['keduanya', 'Keduanya']]]],
    morfologi: [ambangDefault, ['objek', 'Warna objek pada citra asli', [['terang', 'Terang'], ['gelap', 'Gelap']]]],
};

const el = id => document.getElementById(id);
const pilihOperasi = el('operasi');
const pembaca = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
const format = nilai => pembaca.format(nilai);
let kategoriAktif = 'warna';
let citraA = null;
let citraB = null;
let hasilAktif = null;
let namaHasilAktif = '';
let metodeAktif = '';
let urutanA = 0;
let urutanB = 0;
let frameProses;

function isiCanvas(canvas, citra) {
    if (canvas.width !== citra.width) canvas.width = citra.width;
    if (canvas.height !== citra.height) canvas.height = citra.height;
    canvas.getContext('2d').putImageData(citra, 0, 0);
}

function status(pesan, galat = false) {
    el('status').textContent = pesan;
    el('status').toggleAttribute('data-galat', galat);
}

function tambahkanOpsi(select, opsi) {
    for (const [nilai, nama] of opsi) select.append(new Option(nama, nilai));
}

function buatParameter(aturan) {
    const [nama, keterangan, min, max, langkah, awal] = aturan;
    const label = document.createElement('label');
    label.className = 'field';
    label.textContent = keterangan;
    const id = 'param-' + nama;
    label.htmlFor = id;
    if (Array.isArray(min)) {
        const select = document.createElement('select');
        select.id = id;
        select.name = nama;
        tambahkanOpsi(select, min);
        label.append(select);
    } else {
        const pasangan = document.createElement('span');
        pasangan.className = 'range-pair';
        const slider = document.createElement('input');
        Object.assign(slider, { type: 'range', min, max, step: langkah, value: awal });
        slider.setAttribute('aria-label', keterangan + ' (slider)');
        const angka = document.createElement('input');
        Object.assign(angka, { type: 'number', id, name: nama, min, max, step: langkah, value: awal, required: true });
        slider.addEventListener('input', () => { angka.value = slider.value; });
        angka.addEventListener('input', () => { if (angka.checkValidity()) slider.value = angka.value; });
        pasangan.append(slider, angka);
        label.append(pasangan);
    }
    return label;
}

function aturMetode() {
    const metode = pilihOperasi.value;
    const [rumus, penjelasan, konteks] = teoriMetode[metode];
    el('parameter').replaceChildren(...(parameterMetode[metode] || []).map(buatParameter));
    el('nama-metode').textContent = pilihOperasi.selectedOptions[0].textContent;
    el('rumus').textContent = rumus;
    el('teori').textContent = penjelasan;
    el('sumber-metode').textContent = konteks;
    el('citra-b').hidden = !metodeDuaCitra.has(metode);
    el('label-b').textContent = metode === 'matching' ? 'Citra referensi' : 'Citra B';
    el('catatan-b').textContent = metode === 'matching'
        ? 'Ukuran referensi boleh berbeda.'
        : 'Citra B disesuaikan dengan ukuran A jika dimensinya berbeda.';
    pulihkanHasil();
    status('');
    proses();
}

function pilihKategori(nama) {
    kategoriAktif = nama;
    const [judul, deskripsi, grup] = kategori[nama];
    el('judul').textContent = el('breadcrumb').textContent = judul;
    el('deskripsi').textContent = deskripsi;
    for (const tombol of el('navigasi').querySelectorAll('button')) {
        if (tombol.dataset.kategori === nama) tombol.setAttribute('aria-current', 'page');
        else tombol.removeAttribute('aria-current');
    }
    pilihOperasi.replaceChildren();
    for (const [label, opsi] of grup) {
        const optgroup = document.createElement('optgroup');
        optgroup.label = label;
        tambahkanOpsi(optgroup, opsi);
        pilihOperasi.append(optgroup);
    }
    aturMetode();
}

function tampilkanHasil(citra, label, metode = '') {
    hasilAktif = citra;
    namaHasilAktif = label;
    metodeAktif = metode;
    isiCanvas(el('hasil'), citra);
    el('nama-hasil').textContent = label;
    el('dimensi-hasil').textContent = citra.width + ' × ' + citra.height;
    el('unduh').disabled = false;
    el('inspektor').textContent = 'Klik gambar untuk melihat nilai piksel.';
}

function pulihkanHasil() {
    cancelAnimationFrame(frameProses);
    frameProses = undefined;
    el('matriks').hidden = true;
    el('panel-perbandingan').hidden = true;
    el('perbandingan').replaceChildren();
    if (!citraA) return;
    tampilkanHasil(citraA, 'Citra asli');
    gambarHistogram(pilihOperasi.value);
}

function buatKanvas(lebar, tinggi) {
    const canvas = document.createElement('canvas');
    canvas.width = lebar;
    canvas.height = tinggi;
    return canvas;
}

function bacaElemenGambar(gambar, lebar = gambar.naturalWidth, tinggi = gambar.naturalHeight, halus = true) {
    const ctx = buatKanvas(lebar, tinggi).getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, lebar, tinggi);
    ctx.imageSmoothingEnabled = halus;
    ctx.drawImage(gambar, 0, 0, lebar, tinggi);
    return ctx.getImageData(0, 0, lebar, tinggi);
}

async function bacaGambar(url) {
    const gambar = new Image();
    gambar.src = url;
    await gambar.decode();
    const skala = Math.min(1, 1200 / Math.max(gambar.naturalWidth, gambar.naturalHeight));
    const lebar = Math.max(1, Math.round(gambar.naturalWidth * skala));
    const tinggi = Math.max(1, Math.round(gambar.naturalHeight * skala));
    return bacaElemenGambar(gambar, lebar, tinggi);
}

function samakanUkuranB(citraA, citraB) {
    if (citraA.width === citraB.width && citraA.height === citraB.height) return citraB;
    const canvas = buatKanvas(citraB.width, citraB.height);
    isiCanvas(canvas, citraB);
    return bacaElemenGambar(canvas, citraA.width, citraA.height, false);
}

function tetapkanA(citra, nama) {
    citraA = citra;
    isiCanvas(el('asli'), citra);
    el('nama-a').textContent = nama;
    el('dimensi-a').textContent = citra.width + ' × ' + citra.height;
    el('reset').disabled = false;
    pulihkanHasil();
    proses();
}

function tetapkanB(citra, nama) {
    citraB = citra;
    isiCanvas(el('referensi'), citra);
    el('nama-b').textContent = nama + ' · ' + citra.width + ' × ' + citra.height;
    el('pratinjau-b').hidden = false;
    if (metodeDuaCitra.has(pilihOperasi.value)) proses();
    else status('');
}

function contohBuatan(nama) {
    const canvas = nama === 'biner' ? buatKanvas(96, 72) : buatKanvas(640, 480);
    const { width: lebar, height: tinggi } = canvas;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const gradien = ctx.createLinearGradient(0, 0, lebar, 0);
    if (nama === 'biner') {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, lebar, tinggi);
        ctx.fillStyle = '#fff';
        ctx.fillRect(11, 15, 28, 31);
        ctx.fillRect(41, 18, 20, 25);
        ctx.fillRect(66, 44, 17, 15);
        ctx.fillRect(63, 12, 2, 2);
        for (const [x, y] of [[5, 9], [16, 56], [70, 35], [86, 15], [90, 62], [43, 57]]) {
            ctx.fillRect(x, y, 1, 1);
        }
        ctx.fillStyle = '#000';
        ctx.fillRect(24, 25, 2, 2);
        ctx.fillRect(72, 49, 2, 2);
    } else {
        gradien.addColorStop(0, nama === 'cahaya' ? '#505050' : '#626262');
        gradien.addColorStop(1, nama === 'cahaya' ? '#e7e7e7' : '#969696');
        ctx.fillStyle = gradien;
        ctx.fillRect(0, 0, lebar, tinggi);
        ctx.fillStyle = nama === 'cahaya' ? 'rgba(0,0,0,.58)' : '#777';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText(nama === 'cahaya' ? 'Uji pencahayaan' : 'Kontras rendah', 38, 120);
        for (let y = 169; y < 400; y += 39) {
            ctx.fillRect(42, y, 123, 8);
            ctx.fillRect(183, y, 206, 8);
            ctx.fillRect(410, y, 168 - (y % 51), 8);
        }
    }
    return ctx.getImageData(0, 0, lebar, tinggi);
}

async function muatContoh(nama) {
    const urutan = ++urutanA;
    const label = {
        foto: 'Danau Moraine',
        biner: 'Objek biner dengan derau',
        cahaya: 'Pencahayaan tidak merata',
        sempit: 'Citra kontras rendah',
    };
    status('Memuat citra contoh…');
    try {
        const citra = nama === 'foto' ? await bacaGambar(fotoContohDataUrl) : contohBuatan(nama);
        if (urutan !== urutanA) return;
        tetapkanA(citra, label[nama]);
    } catch {
        if (urutan !== urutanA) return;
        status('Citra contoh tidak dapat dibuka. Pilih contoh lain atau buka gambar sendiri.', true);
    }
}

async function muatBerkas(input, untukA) {
    const berkas = input.files[0];
    input.value = '';
    if (!berkas) return;
    const urutan = untukA ? ++urutanA : ++urutanB;
    const terbaru = () => urutan === (untukA ? urutanA : urutanB);
    const url = URL.createObjectURL(berkas);
    status('Membaca gambar…');
    try {
        const citra = await bacaGambar(url);
        if (!terbaru()) return;
        if (untukA) {
            el('contoh').value = '';
            tetapkanA(citra, berkas.name);
        } else {
            tetapkanB(citra, berkas.name);
        }
    } catch {
        if (terbaru()) status('Berkas tidak dapat dibaca sebagai gambar. Coba PNG, JPG, atau WebP.', true);
    } finally {
        URL.revokeObjectURL(url);
    }
}

function buatSeri(citra, mode, nama, warna) {
    const { kanal } = histogram(citra, mode);
    return kanal.map((nilai, i) => mode === 'rgb'
        ? { nilai, nama: ['Merah', 'Hijau', 'Biru'][i], warna: ['#ff8790', '#72d4a9', '#87afff'][i] }
        : { nilai, nama, warna });
}

function langkahSumbu(puncak, pembagian, persen) {
    const target = puncak / pembagian || 1;
    const pangkat = 10 ** Math.floor(Math.log10(target));
    const kelipatan = [1, 2, 2.5, 5, 10].find(n => n * pangkat >= target);
    const langkah = kelipatan * pangkat;
    return persen ? langkah : Math.ceil(langkah);
}

function lukisHistogram(seri, mode) {
    const canvas = el('grafik');
    const lebar = canvas.clientWidth;
    if (!lebar) return;
    const pisahKanal = mode === 'rgb';
    const persen = mode === 'normal';
    const tinggiPanel = pisahKanal ? 103 : 193;
    const panel = pisahKanal ? seri.map(kanal => [kanal]) : [seri];
    const tinggi = tinggiPanel * panel.length + 44;
    const skala = window.devicePixelRatio || 1;
    canvas.style.height = tinggi + 'px';
    const lebarPiksel = Math.round(lebar * skala);
    const tinggiPiksel = Math.round(tinggi * skala);
    if (canvas.width !== lebarPiksel) canvas.width = lebarPiksel;
    if (canvas.height !== tinggiPiksel) canvas.height = tinggiPiksel;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(skala, 0, 0, skala, 0, 0);
    const kiri = persen ? 57 : 72;
    const kanan = lebar - 17;
    const lebarBin = (kanan - kiri) / 256;
    const satuan = persen ? 100 : 1;
    const pembagian = pisahKanal ? 2 : 4;
    const posisiX = i => kiri + (i + 0.5) * lebarBin;

    panel.forEach((kanal, i) => {
        const atas = i * tinggiPanel + (pisahKanal ? 26 : 13);
        const bawah = (i + 1) * tinggiPanel;
        const puncak = Math.max(...kanal.map(s => Math.max(...s.nilai))) * satuan;
        const langkah = langkahSumbu(puncak, pembagian, persen);
        const batas = langkah * pembagian;
        const posisiY = nilai => bawah - (nilai / batas) * (bawah - atas);

        if (pisahKanal) {
            ctx.fillStyle = kanal[0].warna;
            ctx.font = '600 12px "Segoe UI", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(kanal[0].nama, kiri, atas - 13);
        }

        ctx.font = '11px Consolas, monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#b4bfbc';
        for (let tick = 0; tick <= pembagian; tick++) {
            const nilai = tick * langkah;
            const y = posisiY(nilai);
            ctx.fillText(format(nilai) + (persen ? '%' : ''), kiri - 9, y);
            ctx.strokeStyle = tick === 0 ? '#687775' : '#303a3c';
            ctx.beginPath();
            ctx.moveTo(kiri, y);
            ctx.lineTo(kanan, y);
            ctx.stroke();
        }

        for (const { nilai, warna } of kanal) {
            ctx.fillStyle = warna;
            ctx.globalAlpha = kanal.length === 1 ? 0.88 : 0.60;
            nilai.forEach((frekuensi, bin) => {
                if (!frekuensi) return;
                const y = posisiY(frekuensi * satuan);
                ctx.fillRect(kiri + bin * lebarBin, y, lebarBin, bawah - y);
            });
        }
        ctx.globalAlpha = 1;
    });

    const dasar = tinggiPanel * panel.length;
    ctx.font = '11px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#b4bfbc';
    ctx.strokeStyle = '#687775';
    ctx.textBaseline = 'middle';
    for (const intensitas of [0, 64, 128, 192, 255]) {
        const x = posisiX(intensitas);
        ctx.beginPath();
        ctx.moveTo(x, dasar);
        ctx.lineTo(x, dasar + 4);
        ctx.stroke();
        ctx.fillText(intensitas, x, dasar + 14);
    }
    ctx.font = '12px "Segoe UI", sans-serif';
    ctx.fillText('Intensitas piksel', (kiri + kanan) / 2, dasar + 33);
}

function gambarHistogram(metode) {
    const mode = { histRgb: 'rgb', histNormal: 'normal', matching: 'normal' }[metode] || 'abu';
    const seri = buatSeri(citraA, mode, 'Citra asli', '#76c9b7');
    if (mode !== 'rgb' && hasilAktif !== citraA) {
        seri.push(...buatSeri(hasilAktif, mode, 'Hasil', '#f4c473'));
    }
    if (metode === 'matching' && metodeAktif === 'matching' && citraB) {
        seri.push(...buatSeri(citraB, mode, 'Referensi', '#b7a5ff'));
    }
    lukisHistogram(seri, mode);
    const legenda = (mode === 'rgb' ? [] : seri).map(({ nama, warna }) => {
        const label = document.createElement('span');
        const swatch = document.createElement('i');
        swatch.style.backgroundColor = warna;
        label.append(swatch, nama);
        return label;
    });
    el('legenda').replaceChildren(...legenda);
    el('legenda').hidden = legenda.length === 0;
    const frekuensi = seri[0].nilai;
    const minimum = frekuensi.findIndex(n => n > 0);
    const maksimum = frekuensi.findLastIndex(n => n > 0);
    const satuan = mode === 'normal' ? 'Probabilitas (%)' : 'Frekuensi piksel';
    const ringkasan = mode === 'rgb'
        ? 'Setiap kanal memakai skala frekuensinya sendiri.'
        : 'Intensitas citra asli ' + minimum + '–' + maksimum + (mode === 'normal' ? ' · Jumlah probabilitas = 1' : '');
    el('unit-histogram').textContent = satuan;
    el('ringkasan-histogram').textContent = ringkasan;
    el('grafik').setAttribute('aria-label', satuan + '. ' + ringkasan);
}

function tampilkanMorfologi(daftar) {
    const grid = document.createElement('div');
    grid.className = 'comparison-grid';
    for (const { nama, citra, total } of daftar) {
        const figur = document.createElement('figure');
        figur.className = 'preview';
        const judul = document.createElement('figcaption');
        const pilih = document.createElement('button');
        pilih.className = 'comparison-button';
        pilih.type = 'button';
        pilih.textContent = namaMorfologi[nama];
        pilih.title = 'Tampilkan di panel hasil agar bisa diunduh';
        pilih.onclick = () => {
            tampilkanHasil(citra, namaMorfologi[nama] + ' · SE Square 3×3', 'morfologi');
            gambarHistogram('morfologi');
            status(namaMorfologi[nama] + ' ditampilkan pada panel hasil.');
        };
        judul.append(pilih);
        const bungkus = document.createElement('div');
        bungkus.className = 'canvas-wrap';
        const canvas = document.createElement('canvas');
        canvas.setAttribute('aria-label', namaMorfologi[nama]);
        isiCanvas(canvas, citra);
        bungkus.append(canvas);
        const keterangan = document.createElement('div');
        keterangan.className = 'preview-foot';
        const selisih = total - daftar[0].total;
        keterangan.textContent = format(total) + ' piksel objek' + (nama === 'biner' ? '' : ' (' + (selisih > 0 ? '+' : '') + format(selisih) + ')');
        figur.append(judul, bungkus, keterangan);
        grid.append(figur);
    }
    el('perbandingan').replaceChildren(grid);
    el('panel-perbandingan').hidden = false;
}

function tampilkanKompresi(daftar, ukuranAsli) {
    const bungkus = document.createElement('div');
    bungkus.className = 'table-scroll';
    const tabel = document.createElement('table');
    const kepala = tabel.createTHead().insertRow();
    for (const label of ['Metode', 'Ukuran', 'Rasio asli ÷ hasil', 'Penghematan', 'Hasil decoding']) {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = label;
        kepala.append(th);
    }
    const isi = tabel.createTBody();
    for (const hasil of daftar) {
        const row = isi.insertRow();
        const nilai = [
            hasil.nama,
            format(hasil.ukuran) + ' byte',
            format(ukuranAsli / hasil.ukuran) + '×',
            format(100 * (1 - hasil.ukuran / ukuranAsli)) + '%',
            hasil.identik ? 'Identik dengan sumber' : 'Berbeda',
        ];
        for (const sel of nilai) row.insertCell().textContent = sel;
    }
    const catatan = document.createElement('p');
    catatan.className = 'micro';
    catatan.textContent = 'Ukuran RGBA mentah ' + format(ukuranAsli) + ' byte. Penghematan negatif berarti hasil lebih besar daripada data mentah.';
    bungkus.append(tabel, catatan);
    el('perbandingan').replaceChildren(bungkus);
    el('panel-perbandingan').hidden = false;
}

function proses() {
    cancelAnimationFrame(frameProses);
    frameProses = undefined;
    if (!citraA || !el('form-operasi').checkValidity()) return;
    const metode = pilihOperasi.value;
    if (metodeDuaCitra.has(metode) && !citraB) {
        status('Buka citra B atau gunakan contoh B untuk metode ini.', true);
        return;
    }
    const parameter = Object.fromEntries(new FormData(el('form-operasi')));
    const asli = citraA;
    let hasil = asli;
    let label = pilihOperasi.selectedOptions[0].textContent;
    let matriks;
    let perbandingan;
    try {
        if (metode === 'grayscale' || metode === 'histAbu') {
            hasil = grayscale(asli, parameter.metode || 'luminance');
        } else if (metode === 'hsv' || metode === 'ycbcr') {
            hasil = kanalWarna(asli, metode, Number(parameter.kanal));
            label += ' · ' + el('param-kanal').selectedOptions[0].textContent;
        } else if (metode === 'biner' || metode === 'global') {
            hasil = ambangBiner(asli, Number(parameter.ambang), metode === 'biner');
        } else if (metode === 'adaptif') {
            hasil = ambangAdaptif(asli, Number(parameter.blok), Number(parameter.c));
        } else if (metode in operasiKanal) {
            const b = metodeDuaCitra.has(metode) ? samakanUkuranB(asli, citraB) : null;
            hasil = operasiPiksel(asli, metode, Number(parameter.nilai), b);
        } else if (metode === 'stretching') {
            hasil = histogramStretching(asli);
        } else if (metode === 'matching') {
            hasil = histogramMatching(asli, citraB);
        } else if (kategoriAktif === 'geometri') {
            const a = metode === 'flipping' ? parameter.a : Number(parameter.a);
            matriks = matriksTransformasi(metode, a, Number(parameter.b), asli.width, asli.height);
            hasil = transformasi(asli, matriks);
        } else if (metode === 'morfologi') {
            perbandingan = bandingkanMorfologi(asli, Number(parameter.ambang), parameter.objek === 'gelap');
            hasil = perbandingan[0].citra;
            label = 'Biner awal · SE Square 3×3';
        } else if (metode === 'kompresi') {
            perbandingan = bandingkanKompresi(asli);
            hasil = perbandingan[1].hasil;
            label = 'Hasil decode Huffman';
        }

        tampilkanHasil(hasil, label, metode);
        if (matriks) {
            el('matriks').textContent = matriks.map(baris =>
                baris.map(nilai => nilai.toFixed(3).padStart(9)).join(' ')).join('\n');
        }
        el('matriks').hidden = !matriks;
        if (metode === 'morfologi') tampilkanMorfologi(perbandingan);
        else if (metode === 'kompresi') tampilkanKompresi(perbandingan, asli.data.length);
        else el('panel-perbandingan').hidden = true;
        gambarHistogram(metode);
        status(perbandingan ? 'Selesai. Lihat panel Perbandingan hasil.' : 'Hasil siap.');
    } catch (galat) {
        console.error(galat);
        status('Pengolahan gagal. Periksa gambar dan parameter, lalu coba lagi.', true);
    }
}

function bacaPiksel(event, citra, nama) {
    if (!citra) return;
    const kanvas = event.currentTarget;
    const batas = kanvas.getBoundingClientRect();
    const skala = Math.min(batas.width / citra.width, batas.height / citra.height);
    const kiri = batas.left + (batas.width - citra.width * skala) / 2;
    const atas = batas.top + (batas.height - citra.height * skala) / 2;
    const x = Math.floor((event.clientX - kiri) / skala);
    const y = Math.floor((event.clientY - atas) / skala);
    if (x < 0 || y < 0 || x >= citra.width || y >= citra.height) return;
    const i = (y * citra.width + x) * 4;
    const [r, g, b, a] = citra.data.subarray(i, i + 4);
    let informasi = nama + ' (' + x + ', ' + y + ') · RGBA ' + [r, g, b, a].join(', ');
    if (metodeAktif === 'hsv' || metodeAktif === 'ycbcr') {
        const rgb = citraA.data.subarray(i, i + 3);
        if (metodeAktif === 'hsv') {
            const [h, s, v] = rgbKeHsv(...rgb);
            informasi += ' · H ' + format(h) + '°, S ' + format(s * 100) + '%, V ' + format(v * 100) + '%';
        } else {
            const [y, cb, cr] = rgbKeYCbCr(...rgb);
            informasi += ' · Y ' + format(y) + ', Cb ' + format(cb) + ', Cr ' + format(cr);
        }
    }
    el('inspektor').textContent = informasi;
}

el('navigasi').addEventListener('click', event => {
    const tombol = event.target.closest('[data-kategori]');
    if (tombol && tombol.dataset.kategori !== kategoriAktif) pilihKategori(tombol.dataset.kategori);
});
pilihOperasi.addEventListener('change', aturMetode);
el('form-operasi').addEventListener('submit', event => {
    event.preventDefault();
    proses();
});
el('parameter').addEventListener('input', () => {
    if (frameProses === undefined) frameProses = requestAnimationFrame(proses);
});
el('reset').addEventListener('click', () => {
    pulihkanHasil();
    status('Citra asli ditampilkan.');
});
el('unggah-a').addEventListener('click', () => el('file-a').click());
el('unggah-b').addEventListener('click', () => el('file-b').click());
el('file-a').addEventListener('change', event => muatBerkas(event.target, true));
el('file-b').addEventListener('change', event => muatBerkas(event.target, false));
el('contoh-b').addEventListener('click', () => {
    urutanB++;
    const matching = pilihOperasi.value === 'matching';
    tetapkanB(contohBuatan(matching ? 'sempit' : 'biner'), matching ? 'Contoh referensi kontras rendah' : 'Contoh masker biner');
});
el('contoh').addEventListener('change', event => {
    if (event.target.value) muatContoh(event.target.value);
});
el('asli').addEventListener('click', event => bacaPiksel(event, citraA, 'Citra asli'));
el('hasil').addEventListener('click', event => bacaPiksel(event, hasilAktif, 'Hasil'));
el('unduh').addEventListener('click', () => {
    const tautan = document.createElement('a');
    tautan.download = 'lab-citra-' + namaHasilAktif.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') + '.png';
    tautan.href = el('hasil').toDataURL('image/png');
    tautan.click();
});

let lebarGrafik = 0;
new ResizeObserver(([entri]) => {
    const lebar = entri.target.clientWidth;
    if (lebar === lebarGrafik) return;
    lebarGrafik = lebar;
    if (citraA) gambarHistogram(pilihOperasi.value);
}).observe(el('grafik'));

pilihKategori('warna');
el('contoh').value = 'foto';
muatContoh('foto');
