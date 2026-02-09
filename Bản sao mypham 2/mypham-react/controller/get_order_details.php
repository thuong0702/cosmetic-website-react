<?php
// mypham-react/controller/get_order_details.php

session_start();
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

// Bật báo lỗi PHP
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../model/db.php'; 

$order_id = $_GET['order_id'] ?? null;

if (empty($order_id)) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Thiếu mã đơn hàng."]));
}

try {
    // Lấy chi tiết sản phẩm của đơn hàng
    $sql = "SELECT product_name, product_price, quantity 
            FROM order_items 
            WHERE order_id = ?";
    
    $stmt = $conn->prepare($sql);
    // Ép order_id sang integer vì order_id là INT
    $order_id_int = intval($order_id); 
    $stmt->bind_param("i", $order_id_int);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
    
    $stmt->close();
    
    echo json_encode(["status" => "success", "items" => $items]);

} catch (Exception $e) {
    http_response_code(500);
    die(json_encode(["status" => "error", "message" => "Lỗi truy vấn chi tiết đơn hàng: " . $e->getMessage()]));
}
?>