let namaPemain;
let skor = 0;
let soalAktif = 0;

// Daftar soal teka-teki
const soalList = [
    {
        soal: "Berapa jumlah rukun Islam?",
        pilihan: ["5", "6", "7", "8"],
        jawabanBenar: 0
    },
    {
        soal: "Apa nama ibadah yang dilakukan setiap hari lima kali?",
        pilihan: ["Puasa", "Sholat", "Zakat", "Haji"],
        jawabanBenar: 1
    },
    {
        soal: "Siapa Nabi yang dibesarkan oleh Nabi Muhammad SAW?",
        pilihan: ["Nabi Ibrahim", "Nabi Ismail", "Nabi Ali", "Nabi Hasan"],
        jawabanBenar: 1
    },
    {
        soal: "Apa nama buku suci agama Islam?",
        pilihan: ["Injil", "Taurat", "Al-Qur'an", "Zabur"],
        jawabanBenar: 2
    },
    {
        soal: "Di mana tempat melakukan haji?",
        pilihan: ["Madinah", "Mekkah", "Jeddah", "Damaskus"],
        jawabanBenar: 1
    }
];

// Fungsi mulai game
function mulaiGame() {
    namaPemain = document.getElementById("nama-pemain").value;
    if (!namaPemain) {
        alert("Masukkan nama Anda terlebih dahulu!");
        return;
    }
    document.getElementById("halaman-masuk").style.display = "none";
    document.getElementById("halaman-permainan").style.display = "block";
    tampilkanSoal();
}

// Fungsi tampilkan soal
function tampilkanSoal() {
    const soal = soalList[soalAktif];
    document.getElementById("soal").textContent = ${soalAktif + 1}. ${soal.soal};
    const pilihanContainer = document.getElementById("pilihan-container");
    pilihanContainer.innerHTML = "";

    soal.pilihan.forEach((pilihan, index) => {
        const divPilihan = document.createElement("div");
        divPilihan.className = "pilihan";
        divPilihan.textContent = pilihan;
        divPilihan.onclick = () => pilihJawaban(index);
        pilihanContainer.appendChild(divPilihan);
    });

    document.getElementById("tombol-lanjut").style.display = "none";
}

// Fungsi pilih jawaban
function pilihJawaban(index) {
    const soal = soalList[soalAktif];
    const pilihan = document.querySelectorAll(".pilihan");

    // Nonaktifkan semua pilihan
    pilihan.forEach(p => p.onclick = null);

    if (index === soal.jawabanBenar) {
        pilihan[index].classList.add("pilihan-benar");
        skor += 20;
    } else {
        pilihan[index].classList.add("pilihan-salah");
        pilihan[soal.jawabanBenar].classList.add("pilihan-benar");
    }

    document.getElementById("skor-aktif").textContent = Skor: ${skor};
    document.getElementById("tombol-lanjut").style.display = "block";
}

// Fungsi lanjut soal
function lanjutSoal() {
    soalAktif++;
    if (soalAktif < soalList.length) {
        tampilkanSoal();
    } else {
        selesaiGame();
    }
}

// Fungsi selesai game
function selesaiGame() {
    document.getElementById("halaman-permainan").style.display = "none";
    document.getElementById("halaman-selesai").style.display = "block";
    document.getElementById("skor-akhir").textContent = Nama: ${namaPemain} | Skor Akhir: ${skor};
}

// Fungsi simpan skor ke backend PHP
function simpanSkor() {
    fetch("simpan_skor.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: nama_pemain=${encodeURIComponent(namaPemain)}&skor=${skor}
    })
    .then(response => response.text())
    .then(data => {
        document.getElementById("pesan-simpan").textContent = data;
        document.querySelector("button[onclick='simpanSkor()']").disabled = true;
    })
    .catch(error => {
        document.getElementById("pesan-simpan").textContent = "Gagal menyimpan skor!";
    });
}

// Fungsi ulang game
function ulangGame() {
    skor = 0;
    soalAktif = 0;
    document.getElementById("pesan-simpan").textContent = "";
    document.querySelector("button[onclick='simpanSkor()']").disabled = false;
    mulaiGame();
}