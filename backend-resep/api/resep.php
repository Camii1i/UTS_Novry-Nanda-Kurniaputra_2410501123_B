<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once "../config/Database.php";
$conn = Database::connect();

// GET
if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $sql = "SELECT 
                r.id,
                r.nama AS resep,
                r.bahan,
                r.langkah,
                k.nama_kategori,
                s.level
            FROM resep r
            LEFT JOIN kategori k ON r.kategori_id = k.id
            LEFT JOIN kesulitan s ON r.kesulitan_id = s.id";

    $result = $conn->query($sql);

    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit();
}

// POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $input = json_decode(file_get_contents("php://input"), true);

    $nama = $input['resep'];
    $bahan = $input['bahan'];
    $langkah = $input['langkah'];
    $kategori_id = $input['kategori_id'];
    $kesulitan_id = $input['kesulitan_id'];

    $sql = "INSERT INTO resep (nama, bahan, langkah, kategori_id, kesulitan_id)
            VALUES ('$nama', '$bahan', '$langkah', '$kategori_id', '$kesulitan_id')";

    if (!$conn->query($sql)) {
        echo json_encode(["error" => $conn->error]);
        exit();
    }

    echo json_encode(["message" => "BERHASIL"]);
}