// Kedua metode mengodekan urutan byte RGBA yang sama. Header menyimpan dimensi.
function tulisHeader(nama, citra, panjang) {
    const byte = new Uint8Array(panjang);
    for (let i = 0; i < 4; i++) byte[i] = nama.charCodeAt(i);
    const header = new DataView(byte.buffer);
    header.setUint32(4, citra.width);
    header.setUint32(8, citra.height);
    return byte;
}

function encodeRle(citra) {
    const { data } = citra;
    let panjang = 12;
    for (let i = 0; i < data.length;) {
        let run = 1;
        while (run < 255 && data[i + run] === data[i]) run++;
        panjang += 2;
        i += run;
    }
    const byte = tulisHeader('RLE1', citra, panjang);
    let posisi = 12;
    for (let i = 0; i < data.length;) {
        let run = 1;
        while (run < 255 && data[i + run] === data[i]) run++;
        byte[posisi++] = run;
        byte[posisi++] = data[i];
        i += run;
    }
    return byte;
}

function decodeRle(byte) {
    const header = new DataView(byte.buffer, byte.byteOffset, byte.byteLength);
    const hasil = new ImageData(header.getUint32(4), header.getUint32(8));
    let posisi = 0;
    for (let i = 12; i < byte.length; i += 2) {
        const run = byte[i];
        hasil.data.fill(byte[i + 1], posisi, posisi + run);
        posisi += run;
    }
    return hasil;
}

function pohonHuffman(frekuensi) {
    const simpul = [];
    frekuensi.forEach((jumlah, simbol) => {
        if (jumlah > 0) simpul.push({ simbol, jumlah });
    });
    while (simpul.length > 1) {
        // Simbol terkecil memutus seri agar encoder dan decoder membangun pohon yang sama.
        simpul.sort((a, b) => a.jumlah - b.jumlah || a.simbol - b.simbol);
        const kiri = simpul.shift();
        const kanan = simpul.shift();
        simpul.push({
            kiri,
            kanan,
            simbol: Math.min(kiri.simbol, kanan.simbol),
            jumlah: kiri.jumlah + kanan.jumlah,
        });
    }
    return simpul[0];
}

function buatKodeHuffman(simpul, awalan, kode) {
    if (!simpul.kiri) {
        kode[simpul.simbol] = awalan;
        return;
    }
    buatKodeHuffman(simpul.kiri, awalan + '0', kode);
    buatKodeHuffman(simpul.kanan, awalan + '1', kode);
}

function encodeHuffman(citra) {
    const frekuensi = new Uint32Array(256);
    for (const simbol of citra.data) frekuensi[simbol]++;
    const kode = [];
    buatKodeHuffman(pohonHuffman(frekuensi), '', kode);
    let jumlahSimbol = 0;
    let panjangBit = 0;
    frekuensi.forEach((jumlah, simbol) => {
        if (jumlah === 0) return;
        jumlahSimbol++;
        panjangBit += jumlah * kode[simbol].length;
    });
    const awalData = 14 + 5 * jumlahSimbol;
    const byte = tulisHeader('HUF1', citra, awalData + Math.ceil(panjangBit / 8));
    const header = new DataView(byte.buffer);
    header.setUint16(12, jumlahSimbol);
    let posisi = 14;
    frekuensi.forEach((jumlah, simbol) => {
        if (jumlah === 0) return;
        byte[posisi] = simbol;
        header.setUint32(posisi + 1, jumlah);
        posisi += 5;
    });
    let bit = awalData * 8;
    for (const simbol of citra.data) {
        for (const angka of kode[simbol]) {
            if (angka === '1') byte[bit >> 3] |= 1 << (7 - (bit % 8));
            bit++;
        }
    }
    return byte;
}

function decodeHuffman(byte) {
    const header = new DataView(byte.buffer, byte.byteOffset, byte.byteLength);
    const hasil = new ImageData(header.getUint32(4), header.getUint32(8));
    const jumlahSimbol = header.getUint16(12);
    const frekuensi = new Uint32Array(256);
    const awalData = 14 + 5 * jumlahSimbol;
    for (let i = 14; i < awalData; i += 5) {
        frekuensi[byte[i]] = header.getUint32(i + 1);
    }
    const akar = pohonHuffman(frekuensi);
    let bit = awalData * 8;
    for (let i = 0; i < hasil.data.length; i++) {
        let simpul = akar;
        while (simpul.kiri) {
            const angka = (byte[bit >> 3] >> (7 - (bit % 8))) & 1;
            simpul = angka === 0 ? simpul.kiri : simpul.kanan;
            bit++;
        }
        hasil.data[i] = simpul.simbol;
    }
    return hasil;
}

function bandingkanKompresi(citra) {
    const metode = [
        { nama: 'RLE', encode: encodeRle, decode: decodeRle },
        { nama: 'Huffman', encode: encodeHuffman, decode: decodeHuffman },
    ];
    return metode.map(({ nama, encode, decode }) => {
        const byte = encode(citra);
        const hasil = decode(byte);
        const identik = citra.data.every((nilai, i) => nilai === hasil.data[i]);
        return { nama, ukuran: byte.length, hasil, identik };
    });
}
