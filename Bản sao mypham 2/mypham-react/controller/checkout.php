<?php
// mypham-react/controller/checkout.php
// Xử lý logic đặt hàng và thanh toán

session_start();
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// Bật báo lỗi PHP chi tiết để gỡ lỗi tốt hơn. 
error_reporting(E_ALL);
ini_set('display_errors', 1);

// ⚡ Đảm bảo tìm thấy db.php (cùng thư mục với giohang_cn.php) ⚡
require_once __DIR__ . '/../model/db.php'; 

$input = json_decode(file_get_contents("php://input"), true);

if ($input === null) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Dữ liệu đầu vào không hợp lệ. (Không phải JSON)"]));
}

// Lấy thông tin từ JSON
$username = $input['username'] ?? '';
$ten = $input['ten'] ?? '';
$phone = $input['phone'] ?? '';
$address = $input['address'] ?? ''; 
$region = $input['region'] ?? ''; 
$province = $input['province'] ?? ''; 
$cart_items_data = $input['cart_items'] ?? [];

if (!$username) {
    http_response_code(401);
    die(json_encode(["status" => "error", "message" => "Người dùng chưa đăng nhập hoặc username trống."]));
}

if (empty($cart_items_data)) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Giỏ hàng trống."]));
}

$full_address = $address . ', ' . $province . ', ' . $region;
$total_price = 0;

// Tính tổng tiền dựa trên dữ liệu giỏ hàng gửi lên
foreach ($cart_items_data as $item) {
    $price = (float)($item['product_price'] ?? 0);
    $quantity = (int)($item['Soluong'] ?? 0); // Sử dụng key 'Soluong'
    $total_price += ($price * $quantity);
}

// 1. Lấy user_id (Từ bảng users)
$user_id = 0; // Giá trị mặc định nếu không tìm thấy user_id
$user_stmt = $conn->prepare("SELECT user_id FROM users WHERE username = ?");
if ($user_stmt) {
    $user_stmt->bind_param("s", $username);
    if ($user_stmt->execute()) {
        $result = $user_stmt->get_result();
        if ($row = $result->fetch_assoc()) {
            $user_id = (int)$row['user_id'];
        }
    }
    $user_stmt->close();
}


// Bắt đầu Transaction
$conn->begin_transaction();
$order_id = null;

try {
    // 2. Insert thông tin khách hàng vào bảng customers
    $stmt_cust = $conn->prepare("INSERT INTO customers (name, phone, address) VALUES (?, ?, ?)");
    if (!$stmt_cust) throw new Exception("Prepare customers failed: " . $conn->error);
    
    $stmt_cust->bind_param("sss", $ten, $phone, $full_address);
    if (!$stmt_cust->execute()) throw new Exception("Execute customers failed: " . $stmt_cust->error);
    $stmt_cust->close();


    // 3. Insert vào bảng orders
    $status_default = 'Chờ xử lý';

    $stmt_order = $conn->prepare("INSERT INTO orders (user_id, order_date, total_price, status) VALUES (?, NOW(), ?, ?)");
    if (!$stmt_order) throw new Exception("Prepare orders failed: " . $conn->error);
    
    // Binding types: i (user_id), d (total_price), s (status)
    $stmt_order->bind_param("ids", $user_id, $total_price, $status_default);
    if (!$stmt_order->execute()) throw new Exception("Execute orders failed: " . $stmt_order->error);
    $order_id = $conn->insert_id;
    $stmt_order->close();


    // 4. Thêm từng sản phẩm vào order_items
    // LƯU Ý: product_id trong order_items là INT, product_id trong giohang là VARCHAR.
    $stmt_items = $conn->prepare("INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity) VALUES (?, ?, ?, ?, ?)");
    if (!$stmt_items) throw new Exception("Prepare order_items failed: " . $conn->error);

    foreach ($cart_items_data as $item) {
        $product_id_int = intval($item['product_id']); // Ép kiểu sang INT
        
        $quantity = (int)$item['Soluong']; 
        $product_price = (float)$item['product_price'];
        $product_name = $item['product_name']; 

        // Binding types: i (order_id), i (product_id_int), s (product_name), d (product_price), i (quantity)
        $stmt_items->bind_param("iisdi", $order_id, $product_id_int, $product_name, $product_price, $quantity);
        if (!$stmt_items->execute()) throw new Exception("Execute order_items failed: " . $stmt_items->error);
    }
    $stmt_items->close();


    // 5. Xóa giỏ hàng (giohang)
    $stmt_delete = $conn->prepare("DELETE FROM giohang WHERE username = ?");
    if (!$stmt_delete) throw new Exception("Prepare delete failed: " . $conn->error);
    
    $stmt_delete->bind_param("s", $username);

    if (!$stmt_delete->execute()) {
       throw new Exception("Xóa giỏ hàng thất bại: " . $stmt_delete->error);
    }
    $stmt_delete->close();

    // 6. Commit transaction (Xác nhận thay đổi)
    if (!$conn->commit()) {
         throw new Exception("Commit transaction failed: " . $conn->error);
    }
    
    echo json_encode(["status" => "success", "message" => "Đặt hàng thành công! Mã đơn hàng: " . $order_id]);

} catch (Exception $e) {
    $conn->rollback(); 
    http_response_code(500);
    // Trả về lỗi chi tiết từ server để React hiển thị
    die(json_encode(["status" => "error", "message" => "Lỗi xử lý đơn hàng: " . $e->getMessage()]));
}
exit;
?>