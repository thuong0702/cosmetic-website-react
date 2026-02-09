<?php
// mypham-react/controller/get_orders.php

session_start();
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

// Bật báo lỗi PHP
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../model/db.php'; 

$username = $_GET['username'] ?? '';

if (empty($username)) {
    http_response_code(401);
    die(json_encode(["status" => "error", "message" => "Vui lòng đăng nhập để xem đơn hàng."]));
}

try {
    // 1. Lấy user_id từ username
    $user_id = 0;
    $stmt_user = $conn->prepare("SELECT user_id FROM users WHERE username = ?");
    $stmt_user->bind_param("s", $username);
    $stmt_user->execute();
    $result_user = $stmt_user->get_result();
    if ($row_user = $result_user->fetch_assoc()) {
        $user_id = (int)$row_user['user_id'];
    }
    $stmt_user->close();
    
    if ($user_id === 0) {
        // Có thể user_id không được tìm thấy, trả về mảng rỗng
        echo json_encode([]); 
        exit;
    }

    // 2. Lấy danh sách đơn hàng của user_id đó, sắp xếp từ mới nhất
    $sql = "SELECT order_id, order_date, total_price, status 
            FROM orders 
            WHERE user_id = ? 
            ORDER BY order_date DESC";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();s
    
    $orders = [];
    while ($row = $result->fetch_assoc()) {
        $orders[] = $row;
    }
    
    $stmt->close();
    
    echo json_encode($orders);

} catch (Exception $e) {
    http_response_code(500);
    die(json_encode(["status" => "error", "message" => "Lỗi truy vấn đơn hàng: " . $e->getMessage()]));
}
?>