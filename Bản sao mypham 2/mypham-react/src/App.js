import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Import Component Pages
import Home from "./pages/home";  
import Hotspp from "./pages/hotspp"; 
import SonPage from "./pages/son"; 
import MakeupPage from "./pages/makeup"; 
import Toc from "./pages/toc";
import Kcn from "./pages/kcn";
import SalePage from "./pages/sale";
import HuongDan from "./pages/huongdan";
import GioiThieu from "./pages/gioithieu";
import DangNhap from "./pages/dangnhap";
import Register from "./pages/register";
import NewSP from "./pages/newsp";
import AdminPanel from "./pages/admin";
import CartPage from "./pages/giohang";
import Login from "./pages/login";
import Logout from "./pages/Logout";
import ProductDetail from './pages/ProductDetail';
import ThanhToan from './pages/ThanhToan'; // ⚡ Thêm mới
import DonHang from './pages/Donhang'; // ⚡ Import mới
import ChiTietDonHang from './pages/ChiTietDonHang';


function App() {
  
  // App.js CHỈ CÒN LẠI LOGIC ĐỊNH TUYẾN (Routing)
  // Các trang con (Home, GioHang, ProductDetail...) phải tự import và gọi Navbar
  
  return (
    <BrowserRouter>
      {/* Không có Navbar ở đây */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotspp" element={<Hotspp />} />
        <Route path="/son" element={<SonPage />} />
        <Route path="/makeup" element={<MakeupPage />} />
        <Route path="/toc" element={<Toc />} />
        <Route path="/kcn" element={<Kcn />} />
        <Route path="/sale" element={<SalePage />} />
        <Route path="/huongdan" element={<HuongDan />} />
        <Route path="/gioithieu" element={<GioiThieu />} />
        <Route path="/dangnhap" element={<DangNhap />} />
        <Route path="/register" element={<Register />} />
        <Route path="/newsp" element={<NewSP />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/giohang" element={<CartPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<ThanhToan />} />
        <Route path="/orders" element={<DonHang />} /> 
        <Route path="/orders/:orderId" element={<ChiTietDonHang />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;