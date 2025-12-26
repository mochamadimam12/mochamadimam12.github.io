<?php
// Koneksi ke database
$servername = "localhost";
$username = "root"; // Default XAMPP username
$password = ""; // Default XAMPP password
$dbname = "game_agama";

// Buat koneksi
$conn = new mysqli($servername, $username, $password, $dbname);

// Cek koneksi
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Ambil data dari frontend
$nama_pemain = $_POST['nama_pemain'];
$skor = $_POST['skor'];

// Siapkan dan jalankan query
$sql = "INSERT INTO skor (nama_pemain, skor) VALUES (?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("si", $nama_pemain, $skor);

if ($stmt->execute()) {
    echo "Skor berhasil disimpan! Terima kasih sudah bermain :)";
} else {
    echo "Gagal menyimpan skor: " . $sql . "<br>" . $conn->error;
}

// Tutup koneksi
$stmt->close();
$conn->close();
?>