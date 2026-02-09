<?php
// mypham-react/controller/get_cart.php
header("Access-Control-Allow-Origin: http://localhost:3000"); 

// CHO PHÉP GỬI THÔNG TIN XÁC THỰC (CẦN KHI DÙNG withCredentials: true)
header("Access-Control-Allow-Credentials: true"); 

// Các headers khác giữ nguyên
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); // Thêm POST nếu cần cho updatecart.php
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../model/giohang_cn.php'; 

// Lấy username từ query parameter (GET request)
$username = $_GET['username'] ?? '';

if (empty($username)) {
    // Nếu không có username, trả về mảng rỗng để React xử lý Giỏ hàng trống
    echo json_encode([]);
    exit;
}

try {
    global $GioHangModel;
    
    if (!isset($GioHangModel)) {
        throw new Exception("Lỗi: Không thể truy cập Model Giỏ hàng.");
    }
    
    // ⚡ GỌI HÀM ĐÃ SỬA ⚡
    $items = $GioHangModel->get_cart_details($username); 
    
    // Trả về danh sách items (đã bao gồm Tên, Giá, Ảnh từ bảng cart)
    echo json_encode($items);

} catch (Exception $e) {
    http_response_code(500);
    error_log("Lỗi Server get_cart: " . $e->getMessage());
    echo json_encode(["status" => "error", "message" => "Lỗi Server: " . $e->getMessage()]);
}
?>