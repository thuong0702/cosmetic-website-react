<?php  
    // Đảm bảo file db.php đang dùng mysqli_connect hoặc $conn = new mysqli()
    include("db.php");
    
    class user {
        // Hàm này không có tham số, có thể giữ nguyên (nhưng nên dùng prepared statement nếu có điều kiện)
        public function select(){
            global $conn;
            $sql = "SELECT * FROM users";
            $run = $conn->query($sql); // Dùng $conn->query() thay vì mysqli_query() cho nhất quán
            return $run;
        }

        // SỬA LỖI: Dùng Prepared Statement cho bảo mật và tương thích
        public function sl_id($id){
            global $conn;
            $sql = "SELECT * FROM users WHERE user_id = ?";
            $stmt = $conn->prepare($sql);
            
            if (!$stmt) { die("Prepare failed: " . $conn->error); }
            
            $stmt->bind_param("i", $id); // id là số nguyên (integer)
            $stmt->execute();
            return $stmt->get_result(); // Trả về mysqli_result object cho fetch_assoc()
        }
        
        // SỬA LỖI: Dùng Prepared Statement cho bảo mật
        public function insert_account($name, $pass){
            global $conn;
            // Giả sử pass đã được hash trước khi gọi hàm này (Rất khuyến khích)
            $sql = "INSERT INTO users(username, pass) VALUES (?, ?)";
            $stmt = $conn->prepare($sql);
            
            if (!$stmt) { die("Prepare failed: " . $conn->error); }
            
            $stmt->bind_param("ss", $name, $pass); // name và pass là chuỗi (string)
            
            return $stmt->execute(); // Trả về true/false
        }

        // SỬA LỖI: Dùng Prepared Statement cho Đăng nhập
        public function sl_username($name){
            global $conn;
            $sql = "SELECT * FROM users WHERE username = ?";
            $stmt = $conn->prepare($sql);
            
            // THÊM DEBUG CHECK
            if (!$stmt) { 
                die(json_encode(["status" => "error", "message" => "SQL Prepare Failed (User-sl_username): " . $conn->error])); 
            }
            
            $stmt->bind_param("s", $name); // name là chuỗi (string)
            $stmt->execute();
            
            // THÊM DEBUG CHECK
            if ($stmt->error) {
                die(json_encode(["status" => "error", "message" => "SQL Execute Failed (User-sl_username): " . $stmt->error]));
            }

            return $stmt->get_result(); // TRẢ VỀ mysqli_result object TƯƠNG THÍCH VỚI fetch_assoc()
        }
    }
?>