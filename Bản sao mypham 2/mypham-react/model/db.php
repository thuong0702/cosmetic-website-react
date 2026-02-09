<?php
// mypham-react/model/db.php

$servername = "localhost";
$username = "root"; // ⚡ KIỂM TRA LẠI: USERNAME DB CỦA BẠN ⚡
$password = "";    // ⚡ KIỂM TRA LẠI: PASSWORD DB CỦA BẠN (Thường là rỗng "") ⚡
$dbname = "mypham"; // Tên database: mypham

// Tạo kết nối MySQLi
$conn = new mysqli($servername, $username, $password, $dbname);

// Kiểm tra kết nối
if ($conn->connect_error) {
    // Trả về lỗi 500 nếu kết nối thất bại
    http_response_code(500);
    die(json_encode(["status" => "error", "message" => "Lỗi kết nối CSDL: " . $conn->connect_error]));
}

// Thiết lập bộ ký tự
$conn->set_charset("utf8mb4");

// Đặt biến $conn là null nếu lỗi để Class cart có thể bắt lỗi
if ($conn->connect_error) {
    $conn = null;
}
?>