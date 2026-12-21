// Fungsi pengolahan citra bekerja pada ImageData tanpa mengubah input.
function batasi(nilai, minimum = 0, maksimum = 255) {
    return Math.min(maksimum, Math.max(minimum, nilai));
}

function luminance(r, g, b) {
    // Setara dengan 0.299R + 0.587G + 0.114B.
    return (299 * r + 587 * g + 114 * b) / 1000;
}

function nilaiGrayscale(citra) {
    const abu = new Uint8Array(citra.width * citra.height);
    for (let p = 0; p < abu.length; p++) {
        const i = p * 4;
        abu[p] = Math.round(luminance(citra.data[i], citra.data[i + 1], citra.data[i + 2]));
    }
    return abu;
}

function tampilkanAbu(citra, nilai) {
    const hasil = new ImageData(citra.width, citra.height);
    for (let p = 0; p < nilai.length; p++) {
        const i = p * 4;
        hasil.data[i] = hasil.data[i + 1] = hasil.data[i + 2] = nilai[p];
        hasil.data[i + 3] = citra.data[i + 3];
    }
    return hasil;
}

function tampilkanBiner(citra, biner) {
    return tampilkanAbu(citra, biner.map(nilai => nilai * 255));
}

function grayscale(citra, metode) {
    if (metode === 'luminance') return tampilkanAbu(citra, nilaiGrayscale(citra));
    const abu = new Uint8ClampedArray(citra.width * citra.height);
    for (let p = 0; p < abu.length; p++) {
        const i = p * 4;
        abu[p] = Math.round((citra.data[i] + citra.data[i + 1] + citra.data[i + 2]) / 3);
    }
    return tampilkanAbu(citra, abu);
}

function rgbKeHsv(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const maksimum = Math.max(r, g, b);
    const selisih = maksimum - Math.min(r, g, b);
    let hue = 0;
    if (selisih > 0) {
        if (maksimum === r) hue = (g - b) / selisih;
        else if (maksimum === g) hue = (b - r) / selisih + 2;
        else hue = (r - g) / selisih + 4;
    }
    return [(hue * 60 + 360) % 360, maksimum === 0 ? 0 : selisih / maksimum, maksimum];
}

function rgbKeYCbCr(r, g, b) {
    const y = luminance(r, g, b);
    return [y, batasi(128 + (b - y) / 1.772), batasi(128 + (r - y) / 1.402)];
}

function kanalWarna(citra, ruang, kanal) {
    const konversi = ruang === 'hsv' ? rgbKeHsv : rgbKeYCbCr;
    const skala = ruang === 'hsv' ? 255 / (kanal === 0 ? 360 : 1) : 1;
    const nilai = new Uint8ClampedArray(citra.width * citra.height);
    for (let p = 0; p < nilai.length; p++) {
        const i = p * 4;
        const komponen = konversi(citra.data[i], citra.data[i + 1], citra.data[i + 2]);
        nilai[p] = Math.round(komponen[kanal] * skala);
    }
    return tampilkanAbu(citra, nilai);
}

function ambangBiner(citra, ambang, sertakanAmbang) {
    const nilai = nilaiGrayscale(citra);
    for (let p = 0; p < nilai.length; p++) {
        const putih = sertakanAmbang ? nilai[p] >= ambang : nilai[p] > ambang;
        nilai[p] = putih ? 1 : 0;
    }
    return tampilkanBiner(citra, nilai);
}

function ambangAdaptif(citra, blok, konstanta) {
    const { width: lebar, height: tinggi } = citra;
    const abu = nilaiGrayscale(citra);
    const hasil = new Uint8Array(abu.length);
    const radius = (blok - 1) / 2;
    const luasJendela = blok * blok;
    for (let y = 0; y < tinggi; y++) {
        for (let x = 0; x < lebar; x++) {
            let jumlah = 0;
            // Tetangga di luar citra memakai nilai piksel tepi terdekat.
            for (let dy = -radius; dy <= radius; dy++) {
                const ny = batasi(y + dy, 0, tinggi - 1);
                for (let dx = -radius; dx <= radius; dx++) {
                    const nx = batasi(x + dx, 0, lebar - 1);
                    jumlah += abu[ny * lebar + nx];
                }
            }
            const ambangLokal = jumlah / luasJendela - konstanta;
            const p = y * lebar + x;
            hasil[p] = abu[p] > ambangLokal ? 1 : 0;
        }
    }
    return tampilkanBiner(citra, hasil);
}

const operasiKanal = {
    tambah: (a, b) => a + b,
    kurang: (a, b) => a - b,
    kali: (a, b) => a * b / 255,
    bagi: (a, b) => b === 0 ? 0 : a * 255 / b,
    and: (a, b) => a & b,
    or: (a, b) => a | b,
    not: a => (~a) & 255,
    xor: (a, b) => a ^ b,
    brightness: (a, offset) => a + offset,
    contrast: (a, faktor) => (a - 128) * faktor + 128,
    negative: a => 255 - a,
};

function operasiPiksel(citra, nama, parameter, citraB) {
    const hasil = new ImageData(citra.width, citra.height);
    const operasi = operasiKanal[nama];
    for (let i = 0; i < citra.data.length; i += 4) {
        for (let kanal = 0; kanal < 3; kanal++) {
            const p = i + kanal;
            const argumen = citraB ? citraB.data[p] : parameter;
            hasil.data[p] = batasi(Math.round(operasi(citra.data[p], argumen)));
        }
        hasil.data[i + 3] = citra.data[i + 3];
    }
    return hasil;
}

function histogram(citra, mode = 'abu') {
    const jumlahKanal = mode === 'rgb' ? 3 : 1;
    const kanal = Array.from({ length: jumlahKanal }, () => new Float64Array(256));
    let total = 0;
    for (let i = 0; i < citra.data.length; i += 4) {
        if (citra.data[i + 3] === 0) continue;
        if (mode === 'rgb') {
            for (let k = 0; k < 3; k++) kanal[k][citra.data[i + k]]++;
        } else {
            const abu = Math.round(luminance(citra.data[i], citra.data[i + 1], citra.data[i + 2]));
            kanal[0][abu]++;
        }
        total++;
    }
    if (mode === 'normal' && total > 0) {
        for (let i = 0; i < 256; i++) kanal[0][i] /= total;
    }
    return { kanal, total };
}

function histogramStretching(citra) {
    const { kanal: [frekuensi] } = histogram(citra);
    const minimum = frekuensi.findIndex(n => n > 0);
    const maksimum = frekuensi.findLastIndex(n => n > 0);
    if (minimum === maksimum) return grayscale(citra, 'luminance');
    const peta = new Uint8Array(256);
    for (let i = 0; i < peta.length; i++) {
        peta[i] = batasi(Math.round(255 * (i - minimum) / (maksimum - minimum)));
    }
    return terapkanPetaIntensitas(citra, peta);
}

function terapkanPetaIntensitas(citra, peta) {
    return tampilkanAbu(citra, nilaiGrayscale(citra).map(nilai => peta[nilai]));
}

function distribusiKumulatif(citra) {
    const { kanal: [frekuensi] } = histogram(citra, 'normal');
    let kumulatif = 0;
    return frekuensi.map(n => {
        kumulatif += n;
        return kumulatif;
    });
}

function histogramMatching(citra, referensi) {
    const sumber = distribusiKumulatif(citra);
    const target = distribusiKumulatif(referensi);
    const peta = new Uint8Array(256);
    for (let i = 0; i < 256; i++) {
        let jarakTerbaik = Infinity;
        for (let j = 0; j < 256; j++) {
            const jarak = Math.abs(sumber[i] - target[j]);
            if (jarak < jarakTerbaik) {
                peta[i] = j;
                jarakTerbaik = jarak;
            }
        }
    }
    return terapkanPetaIntensitas(citra, peta);
}

function matriksTransformasi(nama, a, b, lebar, tinggi) {
    if (nama === 'translasi') return [[1, 0, a], [0, 1, b], [0, 0, 1]];
    let m00 = 1;
    let m01 = 0;
    let m10 = 0;
    let m11 = 1;
    if (nama === 'rotasi') {
        const radian = a * Math.PI / 180;
        m00 = m11 = Math.cos(radian);
        m10 = Math.sin(radian);
        m01 = -m10;
    } else if (nama === 'scaling') {
        m00 = a;
        m11 = b;
    } else {
        if (a === 'horizontal' || a === 'keduanya') m00 = -1;
        if (a === 'vertikal' || a === 'keduanya') m11 = -1;
    }
    // Koordinat indeks piksel dimulai dari 0, sehingga pusatnya (ukuran - 1) / 2.
    const cx = (lebar - 1) / 2;
    const cy = (tinggi - 1) / 2;
    return [
        [m00, m01, cx - m00 * cx - m01 * cy],
        [m10, m11, cy - m10 * cx - m11 * cy],
        [0, 0, 1],
    ];
}

function transformasi(citra, matriks) {
    const { width: lebar, height: tinggi } = citra;
    const hasil = new ImageData(lebar, tinggi);
    const [[a, b, tx], [c, d, ty]] = matriks;
    const determinan = a * d - b * c;
    if (Math.abs(determinan) < 1e-10) throw new Error('Matriks transformasi tidak dapat dibalik.');
    for (let y = 0; y < tinggi; y++) {
        for (let x = 0; x < lebar; x++) {
            // Pemetaan mundur mencari koordinat sumber dari setiap piksel tujuan.
            const dx = x - tx;
            const dy = y - ty;
            const sx = Math.round((d * dx - b * dy) / determinan);
            const sy = Math.round((-c * dx + a * dy) / determinan);
            if (sx < 0 || sx >= lebar || sy < 0 || sy >= tinggi) continue;
            const tujuan = (y * lebar + x) * 4;
            const sumber = (sy * lebar + sx) * 4;
            for (let k = 0; k < 4; k++) hasil.data[tujuan + k] = citra.data[sumber + k];
        }
    }
    return hasil;
}

function pindaiMorfologi(input, lebar, tinggi, erosi) {
    const hasil = new Uint8Array(input.length);
    for (let y = 0; y < tinggi; y++) {
        for (let x = 0; x < lebar; x++) {
            let jumlahObjek = 0;
            // Square 3×3 memeriksa seluruh sembilan posisi, termasuk piksel pusat.
            for (let ny = y - 1; ny <= y + 1; ny++) {
                for (let nx = x - 1; nx <= x + 1; nx++) {
                    // Di luar batas citra nilainya 0 (latar belakang).
                    if (nx >= 0 && nx < lebar && ny >= 0 && ny < tinggi) {
                        jumlahObjek += input[ny * lebar + nx];
                    }
                }
            }
            const objek = erosi ? jumlahObjek === 9 : jumlahObjek > 0;
            hasil[y * lebar + x] = objek ? 1 : 0;
        }
    }
    return hasil;
}

function bandingkanMorfologi(citra, ambang, objekGelap) {
    const { width: lebar, height: tinggi } = citra;
    const biner = new Uint8Array(lebar * tinggi);
    for (let p = 0; p < biner.length; p++) {
        const i = p * 4;
        const abu = luminance(citra.data[i], citra.data[i + 1], citra.data[i + 2]);
        const objek = objekGelap ? abu < ambang : abu >= ambang;
        biner[p] = objek ? 1 : 0;
    }
    const erosi = pindaiMorfologi(biner, lebar, tinggi, true);
    const dilasi = pindaiMorfologi(biner, lebar, tinggi, false);
    const opening = pindaiMorfologi(erosi, lebar, tinggi, false);
    const closing = pindaiMorfologi(dilasi, lebar, tinggi, true);
    const keluaran = { biner, erosi, dilasi, opening, closing };
    return Object.entries(keluaran).map(([nama, data]) => {
        let total = 0;
        for (const nilai of data) total += nilai;
        return { nama, citra: tampilkanBiner(citra, data), total };
    });
}
