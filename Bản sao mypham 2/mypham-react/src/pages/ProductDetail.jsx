// ProductDetail.jsx (Đã sửa lỗi fetch giỏ hàng và thêm giỏ hàng)
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from "react-router-dom"; 
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProductDetail = () => {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  
  const currentUsername = localStorage.getItem('user_name'); 

  // URL API (không cần username ở đây)
  const BASE_URL = "http://localhost/Bản sao mypham 2/mypham-react";
  const GET_CART_URL = `${BASE_URL}/controller/get_cart.php`; 
  const GET_DETAIL_URL = `${BASE_URL}/controller/get_product_detail.php?id=${id}`;
  const ADD_TO_CART_URL = `${BASE_URL}/controller/add_to_cart.php`;

  // Hàm lấy giỏ hàng từ PHP (useCallback để tối ưu)
  const fetchCartItems = useCallback(() => {
    if (!currentUsername) {
        setCartItems([]);
        return;
    }
    
    // ⚡ SỬA LỖI: Gửi username qua query parameter ⚡
    const finalGetUrl = `${GET_CART_URL}?username=${currentUsername}`;

    fetch(finalGetUrl, { // Sử dụng URL đã có username
      method: "GET",
      credentials: "include"
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
    })
    .then(data => {
      if (Array.isArray(data)) {
        setCartItems(data);
      } else {
        // Xử lý trường hợp server trả về lỗi 400 hoặc 500 nhưng không ném lỗi fetch
        console.error("Dữ liệu giỏ hàng không hợp lệ:", data.message || data);
        setCartItems([]); 
      }
    })
    .catch(err => {
        console.error("Lỗi lấy giỏ hàng:", err);
        setCartItems([]);
    });
  }, [GET_CART_URL, currentUsername]);

  // Tính tổng số lượng trong giỏ
  const currentTotalQuantity = useMemo(() => {
    // ⚡ Đảm bảo dùng tên cột Soluong ⚡
    return cartItems.reduce((sum, item) => 
      sum + Number(item.Soluong || 0)
    , 0);
  }, [cartItems]);

  // Lấy giỏ hàng khi load trang
  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]); 

  // Lấy chi tiết sản phẩm theo ID
  useEffect(() => {
    fetch(encodeURI(GET_DETAIL_URL))
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error("Lỗi lấy chi tiết:", err));
  }, [GET_DETAIL_URL]);

  // Hàm thêm sản phẩm vào giỏ
  const handleAddToCart = async () => {
    if (!currentUsername) {
        alert("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng.");
        navigate("/dangnhap");
        return;
    }
    
    // Kiểm tra đã tải chi tiết sản phẩm chưa
    if (!product || !product.id) {
         alert("Lỗi: Không tìm thấy mã sản phẩm.");
         return;
    }

    try {
      const response = await fetch(ADD_TO_CART_URL, {
          method: "POST",
          // ... headers ...
          body: JSON.stringify({
              // ⚡ BẮT BUỘC: GỬI CẢ username và Soluong (hoặc quantity) ⚡
              username: currentUsername, // Lấy từ localStorage
              product_id: product.id,
              quantity: quantity // Gửi số lượng (dùng quantity để khớp với $data['quantity'] trong PHP)
          })
      });

        const data = await response.json();

        if (response.status === 400) {
            alert(data.message || "Thiếu thông tin.");
            return;
        }

        if (response.status === 500) {
            alert("Lỗi Server: " + (data.message || "Không xác định"));
            return;
        }

        if (data.status === "success") {
            alert(data.message); 
            fetchCartItems(); // Cập nhật giỏ hàng
        } else {
            alert("Lỗi: " + (data.message || "Không xác định"));
        }
    } catch (err) {
        console.error("Lỗi thêm giỏ hàng:", err);
        alert("Lỗi network: Vui lòng kiểm tra Server PHP (XAMPP/WAMP).");
    }
  };

  if (!product) return <p>Đang tải sản phẩm...</p>;
  if (product.error) return <p>{product.error}</p>;

  return (
    <>
      {/* Gửi tổng số lượng sang Navbar */}
      <Navbar totalQuantity={currentTotalQuantity} />

      <div className="container mt-5 mb-5">
        <div 
          style={{ 
            display: "flex", 
            gap: "50px", 
            flexWrap: "wrap", 
            padding: "35px", 
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)", 
            borderRadius: "20px", 
            backgroundColor: "#fff" 
          }}
        >
          {/* Hình sản phẩm */}
          <div style={{ flex: "1 1 300px", textAlign: "center" }}>
            <img 
              src={product.product_image} 
              alt={product.product_name} 
              style={{ maxWidth: "100%", height: "320px", objectFit: "cover", borderRadius: "15px" }} 
            />
          </div>

          {/* Thông tin sản phẩm */}
          <div style={{ flex: "1 1 450px" }}>
            <h2 style={{ color: "#f06292", marginBottom: "15px", fontSize: "34px" }}>
              {product.product_name}
            </h2>

            <p style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "20px" }}>
              Giá: {Number(product.product_price).toLocaleString()} VNĐ
            </p>

            {/* Mô tả chung */}
            <p style={{ lineHeight: "1.7", color: "#555", marginBottom: "15px", fontSize: "16px" }}>
              Đây là một sản phẩm chất lượng, được thiết kế để chăm sóc làn da của bạn 
              một cách tối ưu. Sản phẩm phù hợp cho mọi loại da và có thể dùng hằng ngày.
            </p>

            {/* Mô tả riêng */}
            <p style={{ marginBottom: "25px", color: "#444", fontSize: "15px" }}>
              {product.product_description}
            </p>

            {/* Nhập số lượng và nút thêm */}
            <div style={{ display: "flex", alignItems: "stretch", gap: "15px", marginTop: "15px" }}>
              
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <label htmlFor="quantity" style={{ marginBottom: "5px", fontWeight: "bold" }}>
                  Số lượng:
                </label>

                <input 
                  id="quantity"
                  type="number" 
                  min={1} 
                  value={quantity} 
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                  style={{ 
                    width: "90px",
                    textAlign: "center",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    fontSize: "15px",
                  }}
                />
              </div>

              <button 
                onClick={handleAddToCart} 
                style={{ 
                  padding: "0 20px",  
                  backgroundColor: "#f06292",
                  color: "#fff", 
                  border: "none", 
                  borderRadius: "8px", 
                  cursor: "pointer", 
                  fontWeight: "bold", 
                  fontSize: "15px",
                  flex: "1"
                }}
              >
                Thêm vào giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProductDetail;