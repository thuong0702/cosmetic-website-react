<?php
// mypham-react/controller/add_to_cart.php 

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true"); 

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../model/giohang_cn.php'; 

// Đọc dữ liệu JSON
$data = json_decode(file_get_contents("php://input"), true);

// ⚡ LẤY USERNAME TỪ DỮ LIỆU GỬI LÊN TỪ REACT ⚡
$username = $data['username'] ?? ''; 
$product_id = $data['product_id'] ?? '';
// React gửi là 'quantity', nhưng PHP đang mong đợi 'Soluong' hoặc ngược lại. 
// Nếu React gửi 'quantity', chúng ta nên dùng 'quantity' ở đây hoặc yêu cầu React sửa thành 'Soluong'.
// Dựa vào code React cũ, nó gửi 'quantity' nên ta sửa PHP.
$Soluong = intval($data['quantity'] ?? 1); 

// ⚡ KIỂM TRA BẮT BUỘC CÓ USERNAME ⚡
if (empty($username)) {
    http_response_code(401); // 401 Unauthorized nếu thiếu user
    die(json_encode(["status" => "error", "message" => "Vui lòng đăng nhập để thêm giỏ hàng. (Thiếu username)"]));
}

if (empty($product_id) || $Soluong < 1) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Thiếu thông tin (product_id hoặc Soluong)."]));
}

try {
    global $GioHangModel; 

    // Kiểm tra xem $GioHangModel đã được khởi tạo từ giohang_cn.php chưa
    if (!isset($GioHangModel)) {
        throw new Exception("Lỗi: Không thể truy cập Model Giỏ hàng.");
    }

    // GỌI HÀM VỚI 3 THAM SỐ CẦN THIẾT
    if ($GioHangModel->add_cart($username, $product_id, $Soluong)) {
        echo json_encode(["status" => "success", "message" => "Đã thêm/cập nhật giỏ hàng thành công."]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi CSDL khi thêm giỏ hàng."]);
    }

} catch(Exception $e) {
    http_response_code(500);
    error_log("Lỗi Server add_to_cart: " . $e->getMessage());
    echo json_encode(["status" => "error", "message" => "Lỗi Server: " . $e->getMessage()]);
}
?>