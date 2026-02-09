-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: localhost
-- Thời gian đã tạo: Th12 10, 2025 lúc 06:01 AM
-- Phiên bản máy phục vụ: 10.4.28-MariaDB
-- Phiên bản PHP: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `mypham`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `admins`
--

INSERT INTO `admins` (`id`, `username`, `password`) VALUES
(1, 'Nguyễn Thị Thương', '$2y$10$uY3gwrDJqOv/lpvBqRBlPOuLvKo3iCzrIZjbosRTeoRP1oq566OAC');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart`
--

CREATE TABLE `cart` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `product_name` varchar(255) DEFAULT NULL,
  `product_price` decimal(10,2) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `product_image` varchar(255) DEFAULT NULL,
  `category` varchar(50) NOT NULL DEFAULT 'home'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `cart`
--

INSERT INTO `cart` (`id`, `user_id`, `product_id`, `product_name`, `product_price`, `quantity`, `product_image`, `category`) VALUES
(14, NULL, NULL, 'son bóng', 120000.00, 500, '6ed5d16d311a6cbe81082e19d4b7fe61_1765340153.jpg', 'home'),
(15, NULL, NULL, 'Nước tẩy trang', 350.00, 2000, 'uploads/nước tẩy.jpg', 'home'),
(16, NULL, NULL, 'Combo makeup', 200.00, 45, '6ed5d16d311a6cbe81082e19d4b7fe61_1765340197.jpg', 'home'),
(17, NULL, NULL, 'Mặt nạ hoa hồng', 150.00, 5000, '875f9b99957b763c92d56ae4559a2b85_1765340245.jpg', 'home'),
(18, NULL, NULL, 'Nước hoa Pháp', 300.00, 20, '875f9b99957b763c92d56ae4559a2b85_1765340218.jpg', 'home'),
(19, NULL, NULL, 'Mi hobeba', 150.00, 600, 'uploads/mi giả.jpg', 'home'),
(20, NULL, NULL, 'Kem chống nắng ', 300.00, 400, 'uploads/4.jpg', 'home'),
(21, NULL, NULL, 'Son Dior', 200.00, 300, '875f9b99957b763c92d56ae4559a2b85_1765340256.jpg', 'home'),
(22, NULL, NULL, 'Son Dior', 2000.00, 300, 'uploads/s2.jpg', 'home'),
(23, NULL, NULL, 'dưỡng mi', 200.00, 30, 'uploads/2.jpg', 'home'),
(24, NULL, NULL, 'Son nổ', 300.00, 300, 'uploads/s7.jpg', 'home'),
(25, NULL, NULL, 'son', 120.00, 50, 'uploads/7.jpg', 'home');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `address` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `customers`
--

INSERT INTO `customers` (`id`, `name`, `phone`, `address`) VALUES
(1, 'hoa', '0987761067', '.lk'),
(5, 'hoa', '0987761067', '.lk'),
(6, 'hoa', '0987761067', '.lk'),
(7, 'hoa', '0807', 'klnko'),
(8, 'hoa', '0807', 'klnko'),
(9, 'hoa', '0807', 'klnko'),
(10, 'hoa', '0807', 'klnko'),
(11, 'hoa', '0807', 'klnko'),
(12, 'hoa', '0987761067', 'dd'),
(13, 'Thương', '0987761067', '213123, Hà Nội, Bắc'),
(14, 'Thương', '0987761067', 'qw321, Hà Nội, Bắc'),
(15, 'thao', '0987761067', '123213123, Hà Nội, Bắc'),
(16, 'Thương', '0987761067', '21, Hà Nội, Bắc');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dangnhap`
--

CREATE TABLE `dangnhap` (
  `username` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci DEFAULT NULL,
  `password` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `dangnhap`
--

INSERT INTO `dangnhap` (`username`, `password`) VALUES
('thuong', '123'),
('hoa', '$2y$10$K4436FABhulJ5NAFnvjX.eADCMFhV7P4WvsktgRdehm'),
('yu', '$2y$10$DYkRIEwhwN49h0q2Pjf.IeMtLAoJPnn.VfIfNFkqc62'),
('nguyenthithuong07022005@gmail.comn', '$2y$10$g5NTwSjXJFrXdfwbAnK9k.E0vIbeIdToyKXtpjqhhLg'),
('trang', '$2y$10$r7qIWTTvXq1VJp1kZqGR/uQGlp9XQuwUUc1cEh80BIM'),
('ho', '$2y$10$f3Xa112EMZ7cQ1/El/PHjuGyDczT4j9uheiynkzyVTC'),
('gg', '$2y$10$VnpR0JrH8ie73iUN9NCN8O//aPDh8aCJ.LsgUDvP0Bu'),
('gg', '$2y$10$Ff3jbta6NPUVvDvhsaIe3.OeMKBfQeYcnGUyf6EQX/n'),
('phuong', '$2y$10$Kt0K.GGHaVSPt1tbMGjSs.CDR5G4GaLcOiOJcc955ew'),
('Thương12', '$2y$10$4uL2rxX2rpa.UYpBOuV9Hu0/mYvrN3/ryp9jFYe0/Ch');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `giohang`
--

CREATE TABLE `giohang` (
  `id_cart` int(11) NOT NULL,
  `username` varchar(100) DEFAULT NULL,
  `product_id` varchar(100) DEFAULT NULL,
  `Soluong` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `giohang`
--

INSERT INTO `giohang` (`id_cart`, `username`, `product_id`, `Soluong`) VALUES
(32, 'thao', '11', 2),
(33, 'thao', '12', 2),
(34, 'thao', '16', 1),
(38, 'thao', '13', 1),
(46, NULL, '11', 4),
(51, 'Phương', '16', 1),
(52, 'Phương', '12', 1),
(53, 'Phương', '18', 1),
(54, NULL, '11', 1),
(55, NULL, '11', 2),
(56, NULL, '11', 1),
(58, NULL, '12', 1),
(59, NULL, '17', 1),
(61, NULL, '13', 1),
(62, NULL, '15', 1),
(79, 'thuong', '17', 2),
(80, 'thuong', '15', 1),
(81, 'thuong', '16', 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `order_date` datetime DEFAULT NULL,
  `total_price` decimal(10,2) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Chờ xử lý'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`order_id`, `user_id`, `order_date`, `total_price`, `status`) VALUES
(1, 1, '2025-05-12 14:29:31', 3858.00, 'Đang giao'),
(9, 0, '2025-05-12 18:15:24', 450.00, 'Chờ xác nhận'),
(45, 0, '2025-08-16 14:50:49', 0.00, 'Chờ xác nhận'),
(46, 0, '2025-09-13 10:30:01', 0.00, 'Chờ xác nhận'),
(47, 0, '2025-11-13 00:02:12', 2800.00, 'Đang giao'),
(48, 0, '2025-11-13 08:59:35', 16.00, 'Chờ xác nhận'),
(49, 0, '2025-11-21 00:48:21', 1054.00, 'Chờ xác nhận'),
(50, 1, '2025-12-10 10:09:05', 1804.00, 'Chờ xử lý'),
(51, 1, '2025-12-10 10:57:51', 720.00, 'Chờ xử lý'),
(52, 1, '2025-12-10 11:06:14', 320.00, 'Chờ xử lý'),
(53, 1, '2025-12-10 11:39:28', 1130.00, 'Chờ xử lý');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `product_name` varchar(255) DEFAULT NULL,
  `product_price` decimal(10,2) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `product_name`, `product_price`, `quantity`) VALUES
(1, 1, 11, 'Dưỡng ẩm', 250.00, 10),
(2, 1, 19, 'Mi hobeba', 150.00, 2),
(3, 1, 24, 'Son nổ', 300.00, 1),
(4, 1, 23, 'dưỡng mi', 200.00, 1),
(5, 1, 13, 'mặt nạ', 8.00, 1),
(6, 1, 20, 'Kem chống nắng ', 300.00, 1),
(7, 1, 12, 'Kem nền', 250.00, 1),
(8, 9, 11, 'Dưỡng ẩm', 250.00, 1),
(9, 9, 23, 'dưỡng mi', 200.00, 1),
(10, 47, 11, 'Dưỡng ẩm', 250.00, 7),
(11, 47, 20, 'Kem chống nắng ', 300.00, 1),
(12, 47, 12, 'Kem nền', 250.00, 3),
(13, 48, 13, 'mặt nạ', 8.00, 2),
(14, 49, 15, 'Nước tẩy trang', 350.00, 3),
(15, 49, 16, 'Combo makeup', 2.00, 2),
(16, 50, 20, 'Kem chống nắng ', 300.00, 1),
(17, 50, 14, 'son bóng', 120.00, 5),
(18, 50, 16, 'Combo makeup', 2.00, 2),
(19, 50, 23, 'dưỡng mi', 200.00, 1),
(20, 50, 15, 'Nước tẩy trang', 350.00, 2),
(21, 51, 24, 'Son nổ', 300.00, 2),
(22, 51, 25, 'son', 120.00, 1),
(23, 52, 23, 'dưỡng mi', 200.00, 1),
(24, 52, 14, 'son bóng', 120.00, 1),
(25, 53, 20, 'Kem chống nắng ', 300.00, 1),
(26, 53, 14, 'son bóng', 120.00, 4),
(27, 53, 15, 'Nước tẩy trang', 350.00, 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `username` varchar(100) DEFAULT NULL,
  `pass` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`user_id`, `username`, `pass`) VALUES
(1, 'thuong', '1'),
(2, 'thao', '12'),
(3, 'Phương', '123'),
(4, 'Linh', '123'),
(5, 're', '12'),
(6, 'Ngọc', '1'),
(7, 'thonluong', '123'),
(8, 'Thuongngu', '1');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Chỉ mục cho bảng `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `giohang`
--
ALTER TABLE `giohang`
  ADD PRIMARY KEY (`id_cart`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=54;

--
-- AUTO_INCREMENT cho bảng `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT cho bảng `giohang`
--
ALTER TABLE `giohang`
  MODIFY `id_cart` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=82;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=54;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
