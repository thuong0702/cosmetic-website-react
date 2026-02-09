// src/components/Navbar.jsx

import React, { useEffect, useState, useCallback } from 'react';
import { Link } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const BASE_PATH_ENCODED = "Bản%20sao%20mypham%202";
const BASE_URL = `http://localhost/${BASE_PATH_ENCODED}/mypham-react`;
const LOGOUT_URL = `${BASE_URL}/controller/logout.php`; 
const GET_CART_URL = `${BASE_URL}/controller/get_cart.php`; 


const Navbar = () => {
  // State quản lý số lượng giỏ hàng và trạng thái đăng nhập
  const [cartCount, setCartCount] = useState(0); 
  const [currentUsername, setCurrentUsername] = useState(localStorage.getItem("user_name"));
  
  // Hàm TỰ FETCH DỮ LIỆU GIỎ HÀNG (Sử dụng useCallback để tối ưu)
  const fetchCartQuantity = useCallback(async (user) => {
    const finalUser = user || localStorage.getItem("user_name");
    
    if (!finalUser) {
        setCartCount(0);
        return;
    }
    
    try {
      const response = await axios.get(GET_CART_URL, {
        params: { username: finalUser }, 
        withCredentials: true,
      });
      
      const res = response.data;
      if (Array.isArray(res)) {
          // Tính tổng số lượng từ dữ liệu nhận được
          const total = res.reduce((sum, item) => sum + Number(item.Soluong || 0), 0);
          setCartCount(total);
      } else {
          setCartCount(0);
      }
    } catch (err) {
      console.error("Lỗi fetch giỏ hàng trong Navbar:", err);
    }
  }, []); 


  // 1. Tải giỏ hàng khi component mount
  useEffect(() => {
    fetchCartQuantity(currentUsername);
  }, [fetchCartQuantity, currentUsername]); 
  
  
  // 2. Lắng nghe thay đổi của localStorage (Đăng nhập/Đăng xuất)
  useEffect(() => {
    const handleStorageChange = () => {
      const newUsername = localStorage.getItem("user_name");
      setCurrentUsername(newUsername);
      fetchCartQuantity(newUsername);
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [fetchCartQuantity]); 
  
  // 3. Lắng nghe Custom Event 'cartUpdated' để cập nhật tức thời
  useEffect(() => {
    const handleCartUpdate = () => {
        fetchCartQuantity(localStorage.getItem("user_name"));
    };
    window.addEventListener('cartUpdated', handleCartUpdate);

    return () => {
        window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, [fetchCartQuantity]);


  // Hàm xử lý Đăng xuất (Log out)
  const handleLogout = async (e) => {
    e.preventDefault();
    
    try {
        await axios.post(LOGOUT_URL, {}, { 
            withCredentials: true 
        });
    } catch (error) {
        console.error("Lỗi khi gọi API Logout Server:", error);
    }
    
    localStorage.removeItem("user_name"); 
    setCurrentUsername(null); 
    setCartCount(0);
    
window.location.href = "/"; 
  };
  
  const finalCartCount = currentUsername ? cartCount : 0; 

  return (
    <>
      {/* CSS Navbar */}
      <style>{`
        .navbar-custom { 
          background-color: #ffd6e0; 
          padding: 0.5rem 1rem;
          border-radius: 10px;
        }
        .navbar-brand img { max-height: 50px; border-radius: 50%; }
        .navbar-search { margin-right: auto; }
        .navbar-search input { border: none; outline: none; border-radius: 25px; padding: 5px 15px; width: 220px; }
        .navbar-search button { border: none; background-color: #ff66a3; color: #fff; border-radius: 25px; padding: 5px 15px; margin-left: 5px; cursor: pointer; }
        .navbar-nav { align-items: center; }
        .navbar-nav .dropdown-menu { background-color: #ffe6f0; border-radius: 10px; padding: 10px 0; min-width: 150px; display: none; }
        .navbar-nav .dropdown:hover > .dropdown-menu { display: block; }
        .navbar-nav .dropdown-menu .dropdown-item { color: #000 !important; padding: 8px 20px; }
        .navbar-nav .dropdown-menu .dropdown-item:hover { background-color: #ff66a3; color: #fff !important; }
        .cart-badge { font-size: 0.8rem; top: 0; right: -10px; background-color: #ff66a3 !important; }
        .navbar-toggler { border: none; }
      `}</style>

      {/* Navbar HTML (GIỮ NGUYÊN CẤU TRÚC MENU CỦA BẠN) */}
      <nav className="navbar navbar-expand-lg navbar-custom">
        <div className="container d-flex align-items-center">

          {/* Logo */}
          <Link className="navbar-brand me-3" to="/">
          <img src="/media/logo.jpg" alt="Logo Shop" />
          </Link>

          {/* Thanh tìm kiếm */}
          <div className="navbar-search">
            <form className="d-flex">
              <input type="text" placeholder="Tìm sản phẩm..." />
              <button type="submit"><i className="bi bi-search"></i></button>
            </form>
          </div>

          {/* Nút collapse */}
          <button className="navbar-toggler ms-2" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item"><Link className="nav-link" to="/">Trang Chủ</Link></li>

              {/* Hot SP Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#!" id="hotSP" role="button" data-bs-toggle="dropdown" aria-expanded="false">Hot SP</a>
                <ul className="dropdown-menu" aria-labelledby="hotSP">
                  <li><Link className="dropdown-item" to="/son">Son</Link></li>
                  <li><Link className="dropdown-item" to="/makeup">Makeup</Link></li>
<li><Link className="dropdown-item" to="/kcn">KCN</Link></li>
                  <li><Link className="dropdown-item" to="/toc">Tóc</Link></li>
                </ul>
              </li>

              {/* New SP Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#!" role="button">New SP</a>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/son">Son</Link></li>
                  <li><Link className="dropdown-item" to="/makeup">Makeup</Link></li>
                  <li><Link className="dropdown-item" to="/kcn">KCN</Link></li>
                  <li><Link className="dropdown-item" to="/toc">Tóc</Link></li>
                </ul>
              </li>

              <li className="nav-item"><Link className="nav-link" to="/sale">Sale</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/gioithieu">Giới thiệu</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/huongdan">Hướng dẫn</Link></li>

              {/* User login / logout VÀ ĐƠN HÀNG */}
              {currentUsername ? (
                <li className="nav-item dropdown">
                  <a 
                    className="nav-link dropdown-toggle" 
                    href="#!" 
                    id="userDropdown" 
                    role="button" 
                    data-bs-toggle="dropdown" 
                    aria-expanded="false"
                  >
                    {currentUsername}
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                    <li>
                      <Link className="dropdown-item" to="/orders" style={{color: '#ff66a3'}}>
                        <i className="bi bi-box-seam me-2"></i> Đơn hàng của tôi
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-2"></i> Log out
                      </button>
                    </li>
                  </ul>
                </li>
              ) : (
                <li className="nav-item"><Link className="nav-link" to="/dangnhap">Log in</Link></li>
              )}

              {/* Giỏ hàng */}
              <li className="nav-item position-relative">
                <Link className="nav-link" to="/giohang">
                  <i className="bi bi-cart-fill" style={{ color: '#ff66a3', fontSize: '1.2rem' }}></i>
                  <span className="position-absolute translate-middle badge rounded-pill cart-badge">
                    {/* HIỂN THỊ SỐ LƯỢNG ĐÃ TỰ FETCH */}
                    {finalCartCount}
                  </span>
                </Link>
              </li> 

            </ul>
</div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
