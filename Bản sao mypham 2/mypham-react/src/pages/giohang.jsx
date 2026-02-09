// src/pages/GioHang.jsx 

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from 'react-router-dom'; 

// Cấu hình URL cơ sở
const BASE_PATH_ENCODED = "Bản%20sao%20mypham%202"; 
const BASE_URL = `http://localhost/${BASE_PATH_ENCODED}/mypham-react`; 
const GET_CART_URL = `${BASE_URL}/controller/get_cart.php`; 
const DELETE_CART_URL = `${BASE_URL}/controller/updatecart.php`;

// Cấu hình URL Gốc MỚI để Khắc phục lỗi Ảnh
const PROJECT_ROOT_URL = `http://localhost/${BASE_PATH_ENCODED}/mypham-react/`; 
const UPLOAD_BASE_URL = `${PROJECT_ROOT_URL}public/uploads/`; 

// Hàm chuyển đổi đường dẫn ảnh tương đối ('../uploads/...') thành tuyệt đối HTTP
const getImagePath = (relativePath) => {
    if (!relativePath || typeof relativePath !== 'string') return ''; 
    
    const filename = relativePath.replace('../uploads/', ''); 
    return `${UPLOAD_BASE_URL}${filename}`; 
};


const GioHang = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('user_name') || ''; 
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  // ⚡ THÊM STATE LOADING để chống giật màn hình ⚡
  const [isLoading, setIsLoading] = useState(true); 
  
  // Hàm lấy dữ liệu giỏ hàng
  const fetchCart = useCallback(async () => {
    setIsLoading(true); // Bắt đầu tải, đặt là true
    
    if (!username) {
        setCartItems([]);
        setTotalPrice(0);
        setIsLoading(false); // Kết thúc tải nếu không có username
        return;
    }
    
    try {
      const response = await axios.get(GET_CART_URL, {
        params: { username }, 
        withCredentials: true,
        // FIX CẢNH BÁO ESLint: Thêm ngoặc đơn cho toán tử hỗn hợp
        validateStatus: (status) => (status >= 200 && status < 300) || (status === 400 || status === 500)
      });
      
      const res = response.data;

      if (Array.isArray(res)) {
          setCartItems(res);
          let total = 0;
          res.forEach(item => {
              const quantity = Number(item.Soluong); 
              const price = Number(item.product_price);
              
              if (!isNaN(quantity) && !isNaN(price) && quantity > 0 && price >= 0) {
                  total += quantity * price;
              }
          });
          setTotalPrice(total);
      } else if (res && res.status === 'error') {
          alert(`Lỗi Server (API): ${res.message}`); 
          setCartItems([]);
          setTotalPrice(0);
      } else {
          setCartItems([]);
          setTotalPrice(0);
      }

    } catch (err) {
      console.error("Lỗi fetch giỏ hàng:", err);
      alert("Lỗi Network: Không thể kết nối hoặc kết nối bị từ chối. Vui lòng kiểm tra XAMPP/WAMP (Apache và MySQL).");
      setCartItems([]);
      setTotalPrice(0);
    } finally {
        setIsLoading(false); // ⚡ Kết thúc tải sau khi API xong (dù thành công hay thất bại) ⚡
    }
  }, [username]); 

  useEffect(() => {
    fetchCart();
  }, [fetchCart]); 

  // currentTotalQuantity giữ nguyên nhưng không truyền vào Navbar
  const currentTotalQuantity = useMemo(() => {
      return cartItems.reduce((sum, item) => sum + Number(item.Soluong || 0), 0);
  }, [cartItems]);


  // Xử lý xóa sản phẩm (DELETE_CART_URL là updatecart.php)
  const handleDelete = async (cart_id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?")) {
        return;
    }
    
    try {
      const formData = new URLSearchParams();
      formData.append('pro_id', cart_id); 
      formData.append('txtsub', 'delete');

      const response = await axios.post(
          DELETE_CART_URL, 
          formData.toString(), 
          {
             headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
             withCredentials: true 
          }
      );
      
      if (response.data.status === 'success') {
        alert('Xóa sản phẩm thành công!');
        fetchCart(); 
        // Gửi tín hiệu để Navbar tự cập nhật
        window.dispatchEvent(new Event('cartUpdated')); 
      } else {
        alert(`Xóa giỏ hàng thất bại: ${response.data.message}`);
      }
      
    } catch (err) {
      console.error(err);
      alert('Lỗi server hoặc network khi xóa giỏ hàng.');
    }
  };


  // Hàm chuyển sang trang thanh toán
  const handleGoToCheckout = () => {
    if (cartItems.length === 0) {
        alert("Giỏ hàng trống! Vui lòng thêm sản phẩm.");
        return;
    }
    navigate('/checkout', { state: { cartItems, totalPrice } });
  };
  
  // ⚡ HIỂN THỊ LOADING KHI ĐANG TẢI ⚡
  const renderCartContent = () => {
    if (isLoading) {
        // Dùng một div placeholder có chiều cao tương đối để tránh giật
        return (
            <div style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#ff8fab' }}>
                <div className="spinner-border" role="status" style={{color: '#ff66a3'}}>
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <tr>
              <td colSpan="6" className="text-center p-4" style={{ color:'#ff8fab' }}>Giỏ hàng của bạn đang trống! 🛒</td>
            </tr>
        );
    }

    return cartItems.map(item => {
        const itemPrice = Number(item.product_price) || 0;
        const itemQuantity = Number(item.Soluong) || 0;
        const itemTotal = itemPrice * itemQuantity;

        return (
            <tr key={item.id_cart}>
                <td className="text-center">
                    <img 
                        src={getImagePath(item.product_image)} 
                        width="60" 
                        height="60" 
                        style={{ borderRadius:'8px', boxShadow:'0 1px 4px rgba(0,0,0,0.07)', objectFit: 'cover' }} 
                        alt={item.product_name || "Sản phẩm"} 
                        onError={(e) => { e.target.onerror = null; e.target.src="/placeholder.jpg" }}
                    />
                </td>
                <td>{item.product_name}</td>
                <td style={{color:'#ff8fab'}} className="text-center">{itemPrice.toLocaleString()}₫</td>
                <td className="text-center">{itemQuantity}</td>
                <td className="text-center">
                    <div style={{color:'#ff8fab', fontWeight: 'bold'}}>{itemTotal.toLocaleString()}₫</div>
                </td>
                <td className="text-center">
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id_cart)}>Xóa</button>
                </td>
            </tr>
        );
    });
  };


  return (
    <div>
      {/* KHẮC PHỤC LỖI GIẬT MÀN HÌNH: XÓA PROP total_quantity */}
      <Navbar /> 
      
      <div className="container py-5">
        <h1 className="text-center mb-4" style={{ color:'#ff66a3' }}>Giỏ Hàng Của Bạn</h1>
        
        <div className="cart-section" style={{ display:'flex', gap:'30px', flexWrap:'wrap' }}>
          
          {/* Phần Bảng Giỏ hàng */}
          <div className="cart-left" style={{ flex:2, minWidth:'300px' }}>
            <div className="table-responsive cart-table p-3 mb-4" style={{ background:'#fff', borderRadius:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.08)' }}>
              <table className="table align-middle mb-0">
                <thead>
                  <tr style={{ background:'#ff8fab', color:'#fff', textAlign:'center' }}>
                    <th>Hình ảnh</th>
                    <th>Tên sản phẩm</th>
                    <th>Giá</th>
                    <th>Số lượng</th>
                    <th>Tổng</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Gọi hàm renderCartContent đã được sửa */}
                  {renderCartContent()} 
                </tbody>
              </table>
            </div>

            {/* Chỉ hiển thị Tổng tiền nếu không phải đang loading */}
            {!isLoading && (
                <div className="d-flex justify-content-end mb-4">
                <span className="total-price" style={{ fontSize:'1.5em', fontWeight:'bold', color:'#ff66a3' }}>
                    💰 Tổng tiền: {totalPrice.toLocaleString()}₫
                </span>
                </div>
            )}
          </div>

          {/* Phần Chuyển trang Thanh toán */}
          <div className="cart-right" style={{ flex:1.2, minWidth:'300px' }}>
            <div className="card ta" style={{ border:'none', boxShadow:'0 2px 8px rgba(0,0,0,0.08)', borderRadius:'16px', background:'#fff' }}>
              <div className="card-body">
                <h3 className="card-title text-center mb-4" style={{ color:'#ff8fab', fontWeight:'bold' }}>Tiến hành Thanh toán</h3>
                <p className="text-center">Tổng cộng: <strong style={{color:'#ff66a3'}}>{totalPrice.toLocaleString()}₫</strong></p>
                <button 
                    onClick={handleGoToCheckout} 
                    className="btn w-100" 
                    style={{ background:'#ff66a3', border:'none', color:'white', fontWeight:'bold' }}
                    disabled={cartItems.length === 0 || isLoading} // Vô hiệu hóa nút khi đang tải
                >
                    TIẾN HÀNH THANH TOÁN
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default GioHang;