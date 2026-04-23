<?php
class Database {
    public static function connect() {
        $conn = new mysqli("localhost", "root", "", "resep_nusantara");

        if ($conn->connect_error) {
            die(json_encode([
                "error" => "Koneksi gagal",
                "detail" => $conn->connect_error
            ]));
        }

        return $conn;
    }
}
?>