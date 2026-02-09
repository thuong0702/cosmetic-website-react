<?php
// mypham-react/model/giohang_cn.php 

// Đường dẫn tương đối từ model/giohang_cn.php đến model/db.php
require_once 'db.php'; 

class GioHangModel {
    private $conn;

    public function __construct($db_connection) {
        $this->conn = $db_connection;
    }

    /**
     * Thêm hoặc cập nhật sản phẩm vào bảng giohang.
     */
    public function add_cart($username, $product_id, $quantity) {
        
        // 1. Kiểm tra xem sản phẩm đã tồn tại chưa (Dùng bảng giohang)
        $stmt_check = $this->conn->prepare("SELECT id_cart, Soluong FROM giohang WHERE username = ? AND product_id = ?");
        if (!$stmt_check) {
            error_log("Lỗi prepare SELECT giohang: " . $this->conn->error);
            return false;
        }
        $stmt_check->bind_param("ss", $username, $product_id); 
        $stmt_check->execute();
        $result = $stmt_check->get_result();
        $row = $result->fetch_assoc();
        $stmt_check->close();

        if ($row) {
            // Trường hợp 1: Sản phẩm đã có -> Cập nhật số lượng (cộng dồn)
            $new_quantity = $row['Soluong'] + $quantity;
            if ($new_quantity < 1) $new_quantity = 1;

            $stmt_update = $this->conn->prepare("UPDATE giohang SET Soluong = ? WHERE id_cart = ?");
            if (!$stmt_update) {
                error_log("Lỗi prepare UPDATE giohang: " . $this->conn->error);
                return false;
            }
            $stmt_update->bind_param("ii", $new_quantity, $row['id_cart']);
            $success = $stmt_update->execute();
            $stmt_update->close();
            return $success;

        } else {
            // Trường hợp 2: Sản phẩm chưa có -> Thêm mới
            $stmt_insert = $this->conn->prepare("INSERT INTO giohang (username, product_id, Soluong) VALUES (?, ?, ?)");
            if (!$stmt_insert) {
                error_log("Lỗi prepare INSERT giohang: " . $this->conn->error);
                return false;
            }
            
            $stmt_insert->bind_param("ssi", $username, $product_id, $quantity); 
            $success = $stmt_insert->execute();
            $stmt_insert->close();
            return $success;
        }
    }
    
    // Giữ hàm sl_cart cho các mục đích khác (nếu cần)
    public function sl_cart($username) {
        // ... (giữ nguyên)
        $stmt = $this->conn->prepare("SELECT id_cart, product_id, Soluong FROM giohang WHERE username = ?");
        if (!$stmt) {
            error_log("Lỗi prepare sl_cart: " . $this->conn->error);
            return false;
        }
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $items = [];
        while ($row = $result->fetch_assoc()) {
            $items[] = $row;
        }
        $stmt->close();
        return $items;
    }

    /**
     * Lấy chi tiết giỏ hàng (JOIN với bảng CART)
     */
    public function get_cart_details($username) {
        $query = "
            SELECT 
                g.id_cart,
                g.product_id,
                g.Soluong,
                c.product_name,        
                c.product_price,       
                c.product_image        
            FROM 
                giohang g
            JOIN 
                cart c ON g.product_id = c.id
            WHERE 
                g.username = ?
        ";

        $stmt = $this->conn->prepare($query);
        if (!$stmt) {
            error_log("Lỗi prepare get_cart_details: " . $this->conn->error);
            return false;
        }
        $stmt->bind_param("s", $username); 
        $stmt->execute();
        $result = $stmt->get_result();
        
        $items = [];
        while ($row = $result->fetch_assoc()) {
            $row['product_price'] = floatval($row['product_price']);
            $row['Soluong'] = intval($row['Soluong']);
            $items[] = $row;
        }
        $stmt->close();
        return $items;
    }

    /**
     * ⚡ HÀM FIX LỖI: Xóa sản phẩm khỏi giỏ hàng ⚡
     * Xóa dựa trên id_cart (ID của dòng trong bảng giohang)
     */
    public function delete_pro_in_cart($cart_id) {
        // SQL Xóa
        $stmt = $this->conn->prepare("DELETE FROM giohang WHERE id_cart = ?");
        
        if (!$stmt) {
            error_log("Lỗi prepare DELETE giohang: " . $this->conn->error);
            return false;
        }

        $stmt->bind_param("i", $cart_id);
        $success = $stmt->execute();
        $affected_rows = $stmt->affected_rows;
        $stmt->close();
        
        // Trả về true nếu ít nhất 1 hàng bị xóa
        return $success && $affected_rows > 0;
    }
}

// Khởi tạo model nếu kết nối CSDL tồn tại
// Giả sử file db.php cung cấp biến $conn (MySQLi connection)
if (isset($conn)) {
    // ⚡ Đổi tên biến này thành tên mà updatecart.php đang sử dụng (Dựa trên lỗi trước là $model) ⚡
    // Tuy nhiên, theo convention thì nên dùng tên chính xác. 
    // Tôi sẽ giữ tên $GioHangModel và sửa lại file controller.
    $GioHangModel = new GioHangModel($conn);
} else {
    error_log("Không thể kết nối CSDL trong giohang_cn.php");
}
?>