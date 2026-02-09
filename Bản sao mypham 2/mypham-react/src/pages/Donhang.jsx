// src/pages/DonHang.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const BASE_URL = "http://localhost/Bản%20sao%20mypham%202/mypham-react";
// ⚡ FIX LỖI 1: Gọi đúng file orders.php đã được xác nhận hoạt động ⚡
const GET_ORDERS_URL = `${BASE_URL}/controller/orders.php`; 

const DonHang = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('user_name') || '';
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Dùng useCallback để tránh render lại vô ích
    const fetchOrders = useCallback(async () => {
        if (!username) {
            setError("Bạn chưa đăng nhập. Vui lòng đăng nhập.");
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(GET_ORDERS_URL, {
                params: { username }, 
                withCredentials: true,
                validateStatus: (status) => status >= 200 && status < 300 || status === 401 || status === 500
            });
            
            const res = response.data;

            if (Array.isArray(res)) {
                setOrders(res);
                setError(null);
            } else if (res && res.status === 'error') {
                setError(res.message || "Lỗi server khi tải đơn hàng.");
            } else {
                 // Trường hợp array rỗng hoặc dữ liệu không hợp lệ khác
                setOrders([]);
                setError(null); 
            }

        } catch (err) {
            console.error("Lỗi fetch đơn hàng:", err);
            // Thông báo lỗi chung, nhưng lỗi chính xác là CORS hoặc Network
            setError("Lỗi Network: Không kết nối được với Server PHP. (Kiểm tra CORS/console).");
        } finally {
            setLoading(false);
        }
    }, [username]); 

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]); 

    // Hàm chuyển sang trang chi tiết
    const handleViewDetails = (order) => {
        navigate(`/orders/${order.order_id}`, { state: { order } });
    };

    // currentTotalQuantity không còn cần thiết
    // const currentTotalQuantity = 0; 

    if (loading) {
        return (
            <>
                {/* ⚡ FIX: XÓA PROP total_quantity ⚡ */}
                <Navbar /> 
                <div className="container py-5 text-center">Đang tải đơn hàng...</div>
                <Footer />
            </>
        );
    }
    
    return (
        <div>
            {/* ⚡ FIX: XÓA PROP total_quantity ⚡ */}
            <Navbar /> 
            
            <div className="container py-5">
                <h1 className="text-center mb-5" style={{ color:'#ff66a3' }}>Đơn Hàng Của Tôi</h1>
                
                {error && <div className="alert alert-danger text-center">{error}</div>}

                {!loading && !error && orders.length === 0 && (
                    <div className="alert alert-info text-center">Bạn chưa có đơn hàng nào.</div>
                )}
                
                <div className="row">
                    {orders.map(order => (
                        <div key={order.order_id} className="col-md-6 col-lg-4 mb-4">
                            <div className="card h-100" style={{ border:'1px solid #ffcccc', borderRadius:'12px', boxShadow:'0 4px 12px rgba(0,0,0,0.05)' }}>
                                <div className="card-body">
                                    <h5 className="card-title" style={{ color:'#ff8fab', fontWeight:'bold' }}>Mã Đơn Hàng: #{order.order_id}</h5>
                                    <p className="card-text">
                                        Ngày đặt: <strong>{new Date(order.order_date).toLocaleDateString()}</strong><br/>
                                        Tổng tiền: <strong style={{color:'#ff66a3'}}>{Number(order.total_amount || order.total_price || 0).toLocaleString()}₫</strong><br/>
                                        Trạng thái: <span className={`badge rounded-pill ${order.status === 'Đang giao' ? 'bg-success' : 'bg-warning text-dark'}`}>{order.status}</span>
                                    </p>
                                </div>
                                <div className="card-footer bg-transparent border-top-0">
                                    <button 
                                        onClick={() => handleViewDetails(order)} 
                                        className="btn w-100" 
                                        style={{ background:'#ff8fab', border:'none', color:'white' }}
                                    >
                                        Xem Chi Tiết
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default DonHang;