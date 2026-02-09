<?php
include("db.php");

class product {
    // Lấy tất cả sản phẩm từ bảng cart
    public function select() {
        global $conn;
        $sql = "SELECT * FROM cart";  // query từ bảng cart
        $run = mysqli_query($conn, $sql);
        return $run;
    }

    // Thêm sản phẩm
    public function insert($tensp, $gia, $sl, $hinhanh) {
        global $conn;
        $sql = "INSERT INTO cart (product_name, product_price, quantity, product_image)
                VALUES ('$tensp', '$gia', '$sl', '$hinhanh')";
        return mysqli_query($conn, $sql);
    }

    // Xóa sản phẩm
    public function delete_product($id) {
        global $conn;
        $sql = "DELETE FROM cart WHERE id='$id'";
        return mysqli_query($conn, $sql);
    }

    // Cập nhật sản phẩm
    public function update_product($id, $tensp, $gia, $sl, $hinhanh) {
        global $conn;
        $sql = "UPDATE cart 
                SET product_name='$tensp', product_price='$gia', quantity='$sl', product_image='$hinhanh'
                WHERE id='$id'";
        return mysqli_query($conn, $sql);
    }
}
?>
