<?php
// mypham-react/controller/orders.php
// Xử lý logic hiển thị và cập nhật đơn hàng

// ⚡ FIX LỖI CORS QUAN TRỌNG NHẤT ⚡
// Phải chỉ định rõ origin http://localhost:3000 vì React dùng withCredentials: true
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Credentials: true'); // Bắt buộc khi chỉ định Origin

header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
   http_response_code(200);
   exit();
}

// ⚡ LƯU Ý: Nếu đường dẫn này vẫn bị lỗi, hãy thay bằng require_once '../model/db.php';
require_once __DIR__ . '/../model/db.php'; 

// ⚡ FIX: Khởi tạo biến $conn nếu nó chưa được khởi tạo trong db.php (Phòng lỗi Fatal Error) ⚡
// Dựa trên file SQL, DB là 'mypham'. Vui lòng kiểm tra lại thông số này.
if (!isset($conn) || $conn === false) {
    // Nếu bạn đang dùng kết nối MySQLi thủ công
    $conn = new mysqli('localhost', 'root', '', 'mypham'); 
    
    if ($conn->connect_error) {
        http_response_code(500);
        die(json_encode(['success' => false, 'message' => 'Lỗi kết nối CSDL: ' . $conn->connect_error]));
    }
    $conn->set_charset("utf8mb4"); 
}


$method = $_SERVER['REQUEST_METHOD'];

// Lấy thông tin tất cả đơn hàng (GET)
if ($method === 'GET') {
   $orders = [];
   
   // Lấy danh sách orders và thông tin người nhận từ customers.
   $sql = "SELECT o.*, c.name, c.phone, c.address 
           FROM orders o 
           LEFT JOIN customers c ON c.id = o.order_id 
           ORDER BY o.order_date DESC";
   
   $res = $conn->query($sql);
   if ($res === FALSE) {
       http_response_code(500);
       die(json_encode(['success' => false, 'message' => 'Lỗi truy vấn SQL: ' . $conn->error]));
   }
   
   if ($res) {
       while ($order = $res->fetch_assoc()) {
           $order_id = $order['order_id'];
           
           // Lấy order_items (chi tiết sản phẩm) - Dùng prepared statement
           $items_sql = "SELECT * FROM order_items WHERE order_id=?";
           $items_stmt = $conn->prepare($items_sql);
           
           if ($items_stmt) {
               $items_stmt->bind_param("i", $order_id);
               $items_stmt->execute();
               $items_res = $items_stmt->get_result();
               
               $items = [];
               if ($items_res) {
                   while($item = $items_res->fetch_assoc()) {
                       $items[] = $item;
                   }
               }
               $items_stmt->close();
           } 
           
           $order['items'] = $items;
           $orders[] = $order;
       }
   }
   echo json_encode($orders);
}

// Cập nhật trạng thái đơn hàng (PUT)
if ($method === 'PUT') {
   $input = json_decode(file_get_contents("php://input"), true);
   $order_id = intval($input['order_id'] ?? 0);
   $status = $conn->real_escape_string($input['status'] ?? '');
   
   if ($order_id > 0 && !empty($status)) {
        $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE order_id = ?");
        $stmt->bind_param("si", $status, $order_id);
        if ($stmt->execute()) {
             echo json_encode(['success' => true]);
        } else {
             http_response_code(500);
             echo json_encode(['success' => false, 'message' => 'Lỗi cập nhật CSDL: ' . $stmt->error]);
        }
        $stmt->close();
   } else {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Thiếu order_id hoặc status.']);
   }
}
?>