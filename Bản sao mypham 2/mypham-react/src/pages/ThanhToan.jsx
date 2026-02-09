// src/pages/ThanhToan.jsx (File mới)

import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useLocation, useNavigate } from 'react-router-dom'; // ⚡ Dùng useLocation, useNavigate

const BASE_URL = "http://localhost/Bản%20sao%20mypham%202/mypham-react";
// ⚡ Sửa lại thành controller/checkout.php
const CHECKOUT_URL = `${BASE_URL}/controller/checkout.php`; 

const ThanhToan = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const username = localStorage.getItem('user_name') || '';
    
    // Lấy dữ liệu giỏ hàng từ state của navigate
    const cartItems = location.state?.cartItems || [];
    const totalPrice = location.state?.totalPrice || 0;

    // Chuyển hướng nếu không có dữ liệu
    useEffect(() => {
        if (cartItems.length === 0 && totalPrice > 0) {
            // Chỉ cảnh báo nếu người dùng truy cập trực tiếp và chưa tải lại trang
            // Nếu totalPrice = 0, có thể giỏ hàng trống, chuyển về giỏ hàng
            navigate('/giohang');
        }
    }, [cartItems.length, totalPrice, navigate]);

    // Form state và logic
    const [form, setForm] = useState({
        ten: '',
        phone: '',
        region: 'Bắc',
        province: 'Hà Nội', 
        address: '',
        payment: 'COD'
    });

    const provinces = useMemo(() => ({ 
        'Bắc': ['Hà Nội', 'Hải Phòng', 'Quảng Ninh', 'Bắc Ninh', 'Nam Định'],
        'Trung': ['Thanh Hóa', 'Đà Nẵng', 'Nghệ An', 'Huế', 'Bình Định'],
        'Nam': ['TP Hồ Chí Minh', 'Bình Dương', 'Đồng Nai', 'Long An', 'Cần Thơ']
    }), []);

    useEffect(() => {
        if (provinces[form.region] && provinces[form.region].length > 0) {
            setForm(prev => ({ ...prev, province: provinces[form.region][0] }));
        }
    }, [form.region, provinces]); 

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleCheckout = async (e) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            alert("Giỏ hàng trống! Không thể đặt hàng.");
            return;
        }
        if (!form.ten || !form.phone || !form.address) {
            alert("Vui lòng nhập đầy đủ thông tin giao hàng.");
            return;
        }

        try {
          const response = await axios.post(
              CHECKOUT_URL, 
              { 
                ...form, 
                username, 
                // Cấu trúc dữ liệu gửi lên: product_id, Soluong, product_price, product_name (Lấy từ state)
                cart_items: cartItems.map(item => ({ 
                    product_id: item.product_id, 
                    Soluong: item.Soluong, // Quan trọng: dùng Soluong để khớp với PHP
                    product_price: item.product_price,
                    product_name: item.product_name
                })) 
              },
              { 
                withCredentials: true,
                // RẤT QUAN TRỌNG: Cần cấu hình để bắt lỗi 500 và hiển thị chi tiết
                validateStatus: (status) => status >= 200 && status < 300 || status === 500 
              } 
          );

          if (response.data.status === 'success') {
            alert(response.data.message); 
            // Sau khi đặt hàng thành công, chuyển về trang giỏ hàng
            navigate('/giohang'); 
          } else {
            // Hiển thị lỗi chi tiết từ server (quan trọng để gỡ lỗi)
            alert(`Đặt hàng thất bại: ${response.data.message}`);
          }
          
        } catch (err) {
          console.error("Lỗi đặt hàng chi tiết:", err);
          let errorMessage = 'Lỗi server hoặc network khi đặt hàng.';
          
          if (err.response && err.response.data && err.response.data.message) {
              errorMessage = `Lỗi Server: ${err.response.data.message}`; // Dùng thông báo lỗi chi tiết từ PHP
          } else if (err.message && err.message.includes('Network Error')) {
              errorMessage = "Lỗi Network: Server PHP (XAMPP/WAMP) chưa chạy hoặc đường dẫn sai.";
          }

          alert(errorMessage);
        }
    };
    
    const currentTotalQuantity = cartItems.reduce((sum, item) => sum + Number(item.Soluong || 0), 0);

    return (
        <div>
            <Navbar total_quantity={currentTotalQuantity} />
            <div className="container py-5">
                <h1 className="text-center mb-4" style={{ color:'#ff66a3' }}>Thanh Toán Đơn Hàng</h1>
                
                <div className="row">
                    {/* Cột 1: Thông tin khách hàng và form */}
                    <div className="col-md-7">
                        <div className="card" style={{ border:'none', boxShadow:'0 2px 8px rgba(0,0,0,0.08)', borderRadius:'16px', background:'#fff' }}>
                            <div className="card-body">
                                <h3 className="card-title mb-4" style={{ color:'#ff8fab', fontWeight:'bold' }}>Thông tin giao hàng</h3>
                                <form onSubmit={handleCheckout}>
                                    <div className="mb-3">
                                        <label className="form-label">Họ và tên:</label>
                                        <input type="text" name="ten" className="form-control" required onChange={handleChange} value={form.ten} />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Số điện thoại:</label>
                                        <input type="text" name="phone" className="form-control" required onChange={handleChange} value={form.phone} />
                                    </div>
                                    
                                    {/* Địa chỉ */}
                                    <div className="address-select mb-3" style={{ background:'#fff0f5', borderRadius:'8px', padding:'15px' }}>
                                        <label className="form-label">Vùng:</label>
                                        <select name="region" className="form-select mb-2" value={form.region} onChange={handleChange} required>
                                            {Object.keys(provinces).map(r => <option key={r} value={r}>{r}</option>)}
                                        </select>
                                        <label className="form-label">Tỉnh/Thành phố:</label>
                                        <select name="province" className="form-select mb-2" value={form.province} onChange={handleChange} required>
                                            {provinces[form.region] && provinces[form.region].map(p => <option key={p} value={p}>{p}</option>)}
                                        </select>
                                        <label className="form-label">Địa chỉ chi tiết:</label>
                                        <textarea name="address" className="form-control" rows="2" required onChange={handleChange} placeholder="Số nhà, tên đường..." value={form.address}></textarea>
                                    </div>
                                    
                                    {/* Phương thức thanh toán */}
                                    <div className="payment-method mb-3" style={{ background:'#fff0f5', borderRadius:'8px', padding:'15px' }}>
                                        <label className="form-label d-block mb-2">Phương thức thanh toán:</label>
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="radio" name="payment" value="COD" checked={form.payment==='COD'} onChange={handleChange} />
                                            <label className="form-check-label">Thanh toán khi nhận hàng (COD)</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="radio" name="payment" value="Bank" checked={form.payment==='Bank'} onChange={handleChange} />
                                            <label className="form-check-label">Chuyển khoản ngân hàng</label>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Cột 2: Tóm tắt đơn hàng và nút Đặt hàng */}
                    <div className="col-md-5">
                        <div className="card" style={{ border:'none', boxShadow:'0 2px 8px rgba(0,0,0,0.08)', borderRadius:'16px', background:'#fff' }}>
                            <div className="card-body">
                                <h4 className="card-title mb-3" style={{ color:'#ff8fab', fontWeight:'bold' }}>Tóm Tắt Đơn Hàng</h4>
                                <ul className="list-group list-group-flush mb-3">
                                    {cartItems.map(item => (
                                        <li key={item.id_cart} className="list-group-item d-flex justify-content-between align-items-center">
                                            <span>{item.product_name} ({item.Soluong})</span>
                                            <span style={{color:'#ff66a3'}}>{(Number(item.Soluong) * Number(item.product_price)).toLocaleString()}₫</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="d-flex justify-content-between align-items-center mb-4" style={{ fontSize:'1.2em', fontWeight:'bold', borderTop:'1px solid #eee', paddingTop:'10px' }}>
                                    <span>Tổng cộng:</span>
                                    <span style={{ color:'#ff66a3' }}>{totalPrice.toLocaleString()}₫</span>
                                </div>
                                <button 
                                    type="submit" 
                                    onClick={handleCheckout} 
                                    className="btn w-100" 
                                    style={{ background:'#ff66a3', border:'none', color:'white', fontWeight:'bold' }}
                                >
                                    ĐẶT HÀNG NGAY ({totalPrice.toLocaleString()}₫)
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

export default ThanhToan;