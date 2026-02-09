<?php
include '../model/db.php'; // Kết nối database

$new_password = "07022005"; // Mật khẩu gốc
$hashed_password = password_hash($new_password, PASSWORD_DEFAULT);

$sql = "UPDATE admins SET password='$hashed_password' WHERE username='Nguyễn Thị Thương'";

if ($conn->query($sql) === TRUE) {
    echo "✅ Mật khẩu đã được mã hóa!";
} else {
    echo "❌ Lỗi: " . $conn->error;
}

$conn->close();
?>
