const p = document.querySelector('p');
const search = document.querySelector('.search');
const namaBangun = document.querySelector('.namaBangun');
const input = document.querySelector('input');
const body = document.querySelector('body');
const h1 = document.querySelector('h1');
const h3 = document.querySelector('h3');
const br = document.createElement('br');


function itungPersegi() {
    // menambahkan tombol hitung
    const hitungBtn = document.createElement('button');
    body.appendChild(hitungBtn);

    search.remove();
    h1.innerHTML = 'Kalkulator Sederhana<br>Menghitung Luas Persegi';
    h3.innerHTML = 'Masukkan panjang sisi:';
    input.setAttribute('type', 'number');
    input.setAttribute('placeholder', 'Panjang Sisi');
    hitungBtn.innerHTML = 'Hitung Luas Persegi';
    hitungBtn.classList.add('hitungPersegiBtn');
    const itungPersegi = document.querySelector('.hitungPersegiBtn');

    function hitungLuasPersegi() {
        const sisi = parseFloat(input.value);
        if (sisi > 0) {
            const luas = sisi * sisi;
            p.innerHTML = `Luas Persegi dengan sisi ${sisi} adalah ${luas} dengan rumus Luas = sisi × sisi.`;
        }
        else {
            p.innerHTML = 'Silakan masukkan nilai sisi yang valid (lebih dari 0).';
        }
    }
    itungPersegi.addEventListener('click', hitungLuasPersegi);
    console.log(itungPersegi);

    document.addEventListener('keydown', function (KeyboardEvent) {
        if (KeyboardEvent.key === 'Enter') {
            hitungLuasPersegi();
        }
    });
    const br = document.createElement('br');
    body.appendChild(br);
    const tombolBack = document.createElement('button');
    body.appendChild(tombolBack);
    tombolBack.innerHTML = 'Kembali ke Menu';
    tombolBack.classList.add('kembaliBtn');
    const kembaliBtn = document.querySelector('.kembaliBtn');
    kembaliBtn.addEventListener('click', function () {
        window.location.reload();
    });
}

function itungPersegiPanjang() {
    h1.innerHTML = 'Kalkulator Sederhana<br>Menghitung Luas Persegi Panjang';
    h3.innerHTML = 'Masukkan panjang dan lebar:';
    input.remove();
    search.remove();
    
    const p = document.createElement('p');
    const inputPanjang = document.createElement('input');
    inputPanjang.setAttribute('type', 'number');
    inputPanjang.setAttribute('placeholder', 'Panjang');
    body.appendChild(inputPanjang);

    const inputLebar = document.createElement('input');
    inputLebar.setAttribute('type', 'number');
    inputLebar.setAttribute('placeholder', 'Lebar');
    body.appendChild(inputLebar);
    body.appendChild(p);

    const hitungBtn = document.createElement('button');
    body.appendChild(hitungBtn);
    hitungBtn.innerHTML = 'Hitung Luas Persegi Panjang';
    hitungBtn.classList.add('hitungPersegiPanjangBtn');
    const itungPersegiPanjang = document.querySelector('.hitungPersegiPanjangBtn');
    function hitungLuasPersegiPanjang() {
        const panjang = parseFloat(inputPanjang.value);
        const lebar = parseFloat(inputLebar.value);
        if (panjang > 0 && lebar > 0) {
            const luas = panjang * lebar;
            p.innerHTML = `Luas Persegi Panjang dengan panjang ${panjang} dan lebar ${lebar} adalah ${luas} 
            dengan rumus Luas = panjang × lebar.`;
        }
        else {
            p.innerHTML = 'Silakan masukkan nilai panjang dan lebar yang valid (lebih dari 0).';
        }
    }
    itungPersegiPanjang.addEventListener('click', hitungLuasPersegiPanjang);
    console.log(itungPersegiPanjang);

    document.addEventListener('keydown', function (KeyboardEvent) {
        if (KeyboardEvent.key === 'Enter') {
            hitungLuasPersegiPanjang();
        }
    });
    body.appendChild(br);
    const tombolBack = document.createElement('button');
    body.appendChild(tombolBack);
    tombolBack.innerHTML = 'Kembali ke Menu';
    tombolBack.classList.add('kembaliBtn');
    const kembaliBtn = document.querySelector('.kembaliBtn');
    kembaliBtn.addEventListener('click', function () {
        window.location.reload();
    });
}

function itungSegitiga() {
    h1.innerHTML = 'Kalkulator Sederhana<br>Menghitung Luas Segitiga';
    h3.innerHTML = 'Masukkan alas dan tinggi:';
    input.remove();
    search.remove();

    const inputAlas = document.createElement('input');
    inputAlas.setAttribute('type', 'number');
    inputAlas.setAttribute('placeholder', 'Alas');
    body.appendChild(inputAlas);

    const br = document.createElement('br');
    body.appendChild(br);
    const inputTinggi = document.createElement('input');
    inputTinggi.setAttribute('type', 'number');
    inputTinggi.setAttribute('placeholder', 'Tinggi');
    body.appendChild(inputTinggi);

    const p = document.createElement('p');
    body.appendChild(p);
    const hitungBtn = document.createElement('button');
    body.appendChild(hitungBtn);
    hitungBtn.innerHTML = 'Hitung Luas Segitiga';
    hitungBtn.classList.add('hitungSegitigaBtn');
    const itungSegitiga = document.querySelector('.hitungSegitigaBtn');

    function hitungLuasSegitiga() {
        const alas = parseFloat(inputAlas.value);
        const tinggi = parseFloat(inputTinggi.value);
        if (alas > 0 && tinggi > 0) {
            const luas = 0.5 * alas * tinggi;
            p.innerHTML = `hasilnya adalah ${luas} dengan rumus Luas = ½ × alas= ${alas} × tinggi = ${tinggi}.`;
        }
        else {
            p.innerHTML = 'Silakan masukkan nilai alas dan tinggi yang valid (lebih dari 0).';
        }
    }

    itungSegitiga.addEventListener('click', hitungLuasSegitiga);
    console.log(itungSegitiga);

    document.addEventListener('keydown', function (KeyboardEvent) {
        if (KeyboardEvent.key === 'Enter') {
            hitungLuasSegitiga();
        }
    });
    body.appendChild(br);
    const tombolBack = document.createElement('button');
    body.appendChild(tombolBack);
    tombolBack.innerHTML = 'Kembali ke Menu';
    tombolBack.classList.add('kembaliBtn');
    const kembaliBtn = document.querySelector('.kembaliBtn');
    kembaliBtn.addEventListener('click', function () {
        window.location.reload();
    });
}

function itungLingkaran() {
    h1.innerHTML = 'Kalkulator Sederhana<br>Menghitung Luas Lingkaran';
    h3.innerHTML = 'Masukkan jari-jari:';
    input.setAttribute('type', 'number');
    input.setAttribute('placeholder', 'Jari-jari');
    search.remove();

    const p = document.createElement('p');
    body.appendChild(p);
    const hitungBtn = document.createElement('button');
    body.appendChild(hitungBtn);
    hitungBtn.innerHTML = 'Hitung Luas Lingkaran';
    hitungBtn.classList.add('hitungLingkaranBtn');
    const itungLingkaran = document.querySelector('.hitungLingkaranBtn');

    function hitungLuasLingkaran() {
        const jariJari = parseFloat(input.value);
        if (jariJari > 0) {
            const luas = Math.PI * jariJari * jariJari;
            p.innerHTML = `Luas Lingkaran dengan jari-jari ${jariJari} adalah ${luas.toFixed(1)} dengan rumus Luas = π × r = ${jariJari} × ${jariJari}.`;
        }
        else {
            p.innerHTML = 'Silakan masukkan nilai jari-jari yang valid (lebih dari 0).';
        }
    }

    itungLingkaran.addEventListener('click', hitungLuasLingkaran);
    console.log(itungLingkaran);

    document.addEventListener('keydown', function (KeyboardEvent) {
        if (KeyboardEvent.key === 'Enter') {
            hitungLuasLingkaran();
        }
    });
    body.appendChild(br);
    const tombolBack = document.createElement('button');
    body.appendChild(tombolBack);
    tombolBack.innerHTML = 'Kembali ke Menu';
    tombolBack.classList.add('kembaliBtn');
    const kembaliBtn = document.querySelector('.kembaliBtn');
    kembaliBtn.addEventListener('click', function () {
        window.location.reload();
    });
}


search.addEventListener('click',
    function isiForm1() {
        let bangunDatar = namaBangun.value.toLowerCase();
        if (bangunDatar === 'persegi') {
            itungPersegi();
        } else if (bangunDatar === 'persegi panjang') {
            itungPersegiPanjang();
        } else if (bangunDatar === 'segitiga') {
            itungSegitiga();
        } else if (bangunDatar === 'lingkaran') {
            itungLingkaran();
        } else {
            p.innerHTML = 'Bangun datar tidak ditemukan. Silakan coba lagi.';
            setTimeout(() => {
                p.remove();
            }, 2500);
        }
    }
);