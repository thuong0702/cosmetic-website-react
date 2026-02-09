<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include '../model/db.php';

// Lấy id từ URL
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if($id <= 0){
    echo json_encode(["error" => "ID sản phẩm không hợp lệ"]);
    exit;
}

// Truy vấn sản phẩm theo id
$stmt = $conn->prepare("SELECT * FROM cart WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$res = $stmt->get_result();

$product = $res->fetch_assoc();

if($product){
    // Sửa đường dẫn ảnh để React hiểu
    $product['product_image'] = "http://localhost/Bản%20sao%20mypham%202/mypham-react/public/uploads/" . basename($product['product_image']);
    echo json_encode($product);
} else {
    echo json_encode(["error" => "Không tìm thấy sản phẩm"]);
}
?>
