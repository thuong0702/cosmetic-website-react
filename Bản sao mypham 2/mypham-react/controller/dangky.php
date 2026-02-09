<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include "../model/user.php";
session_start();

// Bật debug lỗi PHP
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Lấy dữ liệu JSON từ React
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["username"]) || !isset($data["password"])) {
    echo json_encode([
        "status" => "error",
        "message" => "Vui lòng nhập đầy đủ thông tin!"
    ]);
    exit;
}

$username = $data["username"];
$password = $data["password"];

$model = new user();
$checkUser = $model->sl_username($username);

if ($checkUser->num_rows > 0) {
    echo json_encode([
        "status" => "error",
        "message" => "UserName đã tồn tại!"
    ]);
    exit;
}

// Thêm tài khoản mới
$insert = $model->insert_account($username, $password);

if ($insert) {
    echo json_encode([
        "status" => "success",
        "message" => "Đăng ký thành công!",
        "redirect" => "/dangnhap"  // React sẽ chuyển sang trang đăng nhập
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Lỗi server, vui lòng thử lại!"
    ]);
}
?>
