<?php
// START: Cấu hình CORS chi tiết hơn
header("Content-Type: application/json");
// Cần thiết lập chính xác origin của React (http://localhost:3000)
// Không nên dùng '*' khi Access-Control-Allow-Credentials là true
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Methods: POST, OPTIONS"); // Thêm OPTIONS
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true"); // Bắt buộc để gửi cookie session
// END: Cấu hình CORS

// Xử lý OPTIONS preflight request (rất quan trọng cho CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

session_start();
include "../model/user.php"; // file kết nối DB + class user

// Lấy dữ liệu JSON từ React
$data = json_decode(file_get_contents("php://input"), true);

// Kiểm tra dữ liệu
if (!isset($data["username"]) || !isset($data["password"])) {
    // START: Đặt mã lỗi HTTP 400
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Vui lòng nhập đầy đủ thông tin!"
    ]);
    exit;
}

$username = $data["username"];
$password = $data["password"];

$model = new user();
$result = $model->sl_username($username);
$user = $result->fetch_assoc();

if (!$user) {
    // START: Đặt mã lỗi HTTP 401
    http_response_code(401);
    echo json_encode([
        "status" => "error",
        "message" => "Sai tài khoản hoặc mật khẩu!"
    ]);
    exit;
}

// So sánh mật khẩu (nếu hash: dùng password_verify)
if ($password === $user["pass"]) {
    $_SESSION['user_name'] = $username;

    // Trả về JSON, React sẽ dùng navigate
    // START: Đặt mã HTTP 200 thành công
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Đăng nhập thành công!"
    ]);
} else {
    // START: Đặt mã lỗi HTTP 401
    http_response_code(401);
    echo json_encode([
        "status" => "error",
        "message" => "Sai tài khoản hoặc mật khẩu!"
    ]);
}
?>