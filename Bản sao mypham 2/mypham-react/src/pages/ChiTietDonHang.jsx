// src/pages/ChiTietDonHang.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const BASE_URL = "http://localhost/Bản%20sao%20mypham%202/mypham-react";
const GET_DETAILS_URL = `${BASE_URL}/controller/get_order_details.php`; 

const ChiTietDonHang = () => {
    const { orderId } = useParams(); // Lấy orderId từ URL (e.g., /orders/45)
    const location = useLocation();
    const navigate = useNavigate();
    
    // Thử lấy thông tin đơn hàng từ state (nếu có)
    const orderSummary = location.state?.order || null; 
    
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!orderId) {
            setError("Mã đơn hàng không hợp lệ.");
            setLoading(false);
            return;
        }

        const fetchDetails = async () => {
            try {
                const response = await axios.get(GET_DETAILS_URL, {
                    params: { order_id: orderId }, 
                    withCredentials: true,
                    validateStatus: (status) => status >= 200 && status < 300 || status === 400 || status === 500
                });
                
                const res = response.data;

                if (res.status === 'success') {
                    setItems(res.items);
                    setError(null);
                } else {
                    setError(res.message || "Lỗi server khi tải chi tiết đơn hàng.");
                }

            } catch (err) {
                console.error("Lỗi fetch chi tiết đơn hàng:", err);
                setError("Lỗi Network: Không kết nối được với Server PHP.");
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [orderId]); 

    // Placeholder cho tổng số lượng giỏ hàng
    const currentTotalQuantity = 0; 
    
    if (loading) {
        return (
            <>
                <Navbar total_quantity={currentTotalQuantity} />
                <div className="container py-5 text-center">Đang tải chi tiết đơn hàng...</div>
                <Footer />
            </>
        );
    }
    
    if (error) {
        return (
            <>
                <Navbar total_quantity={currentTotalQuantity} />
                <div className="container py-5 text-center alert alert-danger">Lỗi: {error}</div>
                <Footer />
            </>
        );
    }

    return (
        <div>
            <Navbar total_quantity={currentTotalQuantity} /> 
            
            <div className="container py-5">
                <h1 className="text-center mb-4" style={{ color:'#ff66a3' }}>Chi Tiết Đơn Hàng #{orderId}</h1>
                
                <div className="card mb-4" style={{ border:'1px solid #ffcccc', borderRadius:'12px', boxShadow:'0 4px 12px rgba(0,0,0,0.05)' }}>
                    <div className="card-body">
                        <h4 style={{color:'#ff8fab'}}>Thông tin chung</h4>
                        <p>Ngày đặt: <strong>{orderSummary ? new Date(orderSummary.order_date).toLocaleDateString() : 'Đang tải...'}</strong></p>
                        <p>Trạng thái: <span className={`badge rounded-pill ${orderSummary?.status === 'Đang giao' ? 'bg-success' : 'bg-warning text-dark'}`}>{orderSummary?.status || 'Không rõ'}</span></p>
                        <p style={{ fontSize:'1.2em', fontWeight:'bold' }}>Tổng tiền: <span style={{color:'#ff66a3'}}>{orderSummary ? Number(orderSummary.total_price).toLocaleString() : '0'}₫</span></p>
                    </div>
                </div>

                <h4 className="mb-3" style={{color:'#ff8fab'}}>Danh sách sản phẩm</h4>
                <div className="table-responsive">
                    <table className="table table-bordered align-middle">
                        <thead style={{ background:'#ff8fab', color:'#fff' }}>
                            <tr>
                                <th>Tên sản phẩm</th>
                                <th className="text-center">Giá</th>
                                <th className="text-center">Số lượng</th>
                                <th className="text-center">Tổng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 ? (
                                <tr><td colSpan="4" className="text-center">Không có sản phẩm nào trong đơn hàng này.</td></tr>
                            ) : (
                                items.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.product_name}</td>
                                        <td className="text-center">{Number(item.product_price).toLocaleString()}₫</td>
                                        <td className="text-center">{item.quantity}</td>
                                        <td className="text-center" style={{color:'#ff66a3'}}>{(Number(item.product_price) * Number(item.quantity)).toLocaleString()}₫</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="text-center mt-4">
                    <button onClick={() => navigate('/orders')} className="btn btn-secondary">
                        <i className="bi bi-arrow-left"></i> Quay lại danh sách đơn hàng
                    </button>
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default ChiTietDonHang;