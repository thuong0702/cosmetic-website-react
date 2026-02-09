<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); // Đặt đúng origin React
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

session_start();
include "../model/db.php";

if(!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in']!==true){
    echo json_encode(["error"=>"Not authorized"]);
    exit();
}

if($_SERVER['REQUEST_METHOD']==='POST'){
    $order_id = $_POST['order_id'] ?? null;
    $status = $_POST['status'] ?? null;

    if($order_id && $status){
        $order_id = intval($order_id);
        $status = mysqli_real_escape_string($conn, $status);
        $update = mysqli_query($conn, "UPDATE orders SET status='$status' WHERE order_id='$order_id'");
        echo json_encode(["success"=>$update]);
    } else {
        echo json_encode(["success"=>false]);
    }
}
?>
