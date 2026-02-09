<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include '../model/db.php';

$res = $conn->query("SELECT * FROM cart");
$data = [];
while($row = $res->fetch_assoc()){
    // sửa đường dẫn ảnh để React hiểu
    $row['product_image'] = "http://localhost/Bản%20sao%20mypham%202/mypham-react/public/uploads/" . basename($row['product_image']);

    $data[] = $row;
}
echo json_encode($data);
?>
