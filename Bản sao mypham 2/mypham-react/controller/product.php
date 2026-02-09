<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Xử lý OPTIONS trước
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../model/db.php';
include '../model/product.php';

$productObj = new product();
$method = $_SERVER['REQUEST_METHOD'];

// ================= GET ==================
if ($method === 'GET') {
    $result = $productObj->select();
    $data = [];

    while ($row = mysqli_fetch_assoc($result)) {
        if (!empty($row['product_image'])) {

            // Đường dẫn ảnh đúng
            $row['image_url'] = 'http://localhost/Bản%20sao%20mypham%202/mypham-react/public/uploads/' 
                                . rawurlencode($row['product_image']);
        } else {
            $row['image_url'] = '';
        }
        $data[] = $row;
    }

    echo json_encode($data);
    exit();
}

// ================= POST ==================
if ($method === 'POST') {
    $action = $_POST['action'] ?? 'insert';

    // ===== UPDATE =====
    if ($action === 'update') {

        $id = $_POST['id'] ?? 0;
        $name = $_POST['product_name'] ?? '';
        $price = $_POST['product_price'] ?? 0;
        $quantity = $_POST['quantity'] ?? 0;

        $image = '';

        // Upload ảnh nếu có
        if (isset($_FILES['product_image']) && $_FILES['product_image']['error'] === 0) {

            $originalName = pathinfo($_FILES['product_image']['name'], PATHINFO_FILENAME);
            $ext = pathinfo($_FILES['product_image']['name'], PATHINFO_EXTENSION);

            // Tạo tên file sạch
            $image = preg_replace('/[^A-Za-z0-9_-]/', '_', $originalName) . '_' . time() . '.' . $ext;

            // Thư mục upload đúng
            $targetFolder = $_SERVER['DOCUMENT_ROOT'] . "/Bản sao mypham 2/mypham-react/public/uploads/";

            if (!is_dir($targetFolder)) {
                mkdir($targetFolder, 0777, true);
            }

            move_uploaded_file($_FILES['product_image']['tmp_name'], $targetFolder . $image);
        }

        $updated = $productObj->update_product($id, $name, $price, $quantity, $image);

        echo json_encode([
            'status' => $updated ? 'success' : 'error',
            'message' => $updated ? 'Cập nhật sản phẩm thành công!' : 'Lỗi cập nhật sản phẩm!'
        ]);
        exit();
    }

    // ===== INSERT =====
    $name = $_POST['product_name'] ?? '';
    $price = $_POST['product_price'] ?? 0;
    $quantity = $_POST['quantity'] ?? 0;

    $image = '';

    if (isset($_FILES['product_image']) && $_FILES['product_image']['error'] === 0) {

        $originalName = pathinfo($_FILES['product_image']['name'], PATHINFO_FILENAME);
        $ext = pathinfo($_FILES['product_image']['name'], PATHINFO_EXTENSION);

        $image = preg_replace('/[^A-Za-z0-9_-]/', '_', $originalName) . '_' . time() . '.' . $ext;

        // Thư mục upload đúng
        $targetFolder = $_SERVER['DOCUMENT_ROOT'] . "/Bản sao mypham 2/mypham-react/public/uploads/";

        if (!is_dir($targetFolder)) {
            mkdir($targetFolder, 0777, true);
        }

        move_uploaded_file($_FILES['product_image']['tmp_name'], $targetFolder . $image);
    }

    $inserted = $productObj->insert($name, $price, $quantity, $image);

    echo json_encode([
        'status' => $inserted ? 'success' : 'error',
        'message' => $inserted ? 'Thêm sản phẩm thành công!' : 'Lỗi thêm sản phẩm!'
    ]);
    exit();
}

// ================= DELETE ==================
if ($method === 'DELETE') {
    parse_str(file_get_contents("php://input"), $delData);
    $id = $delData['id'] ?? 0;

    $deleted = $productObj->delete_product($id);

    echo json_encode([
        'status' => $deleted ? 'success' : 'error',
        'message' => $deleted ? 'Xóa sản phẩm thành công!' : 'Lỗi xóa sản phẩm!'
    ]);
}
