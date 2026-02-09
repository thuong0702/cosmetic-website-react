<?php
// mypham-react/controller/updatecart.php

// START: Cấu hình CORS
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

session_start();
// File này khởi tạo biến $GioHangModel
include "../model/giohang_cn.php"; 

// ⚡ Lỗi debug: Đảm bảo hai dòng này được comment/xóa khi chạy production ⚡
// error_reporting(E_ALL); 
// ini_set('display_errors', 1);

// ⚡ FIX: Thay $model (tên cũ) bằng $GioHangModel (tên object được khởi tạo trong giohang_cn.php) ⚡
$model = $GioHangModel; 

$username = $_SESSION['user_name'] ?? null; 

if (!$username) {
    http_response_code(401);
    die(json_encode(["status" => "error", "message" => "Lỗi: Vui lòng đăng nhập lại để thực hiện xóa."]));
}

// Lấy dữ liệu từ POST
$cart_id = $_POST['pro_id'] ?? null; 
$action_submit = $_POST['txtsub'] ?? null; 

if (!$cart_id || $action_submit !== 'delete') {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Thiếu hoặc sai thông tin xóa."]));
}

$cart_id = (int)$cart_id; 

try {
    // ⚡ FIX: Gọi hàm delete_pro_in_cart đã được thêm vào model ⚡
    $delete_success = $model->delete_pro_in_cart($cart_id);

    if ($delete_success) {
        echo json_encode(["status" => "success", "message" => "Xóa sản phẩm khỏi giỏ hàng thành công."]);
    } else {
        // Lỗi: Hàm xóa trả về false (không tìm thấy ID)
        echo json_encode(["status" => "error", "message" => "Xóa giỏ hàng thất bại. Không tìm thấy ID giỏ hàng để xóa."]);
    }
} catch (Exception $e) {
    // Lỗi: Ghi log lỗi chi tiết ra server, trả về thông báo chung cho client
    error_log("Delete Cart Error: " . $e->getMessage());
    http_response_code(500);
    die(json_encode(["status" => "error", "message" => "Lỗi server khi xử lý xóa giỏ hàng."]));
}
exit;
?>