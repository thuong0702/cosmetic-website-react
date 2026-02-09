import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();
  const currentUsername = localStorage.getItem('user_name'); 

  const [products, setProducts] = useState([]);
  // Thay thế totalQuantity state, bằng cartItems state để lưu dữ liệu giỏ hàng thô
  const [cartItems, setCartItems] = useState([]); 

  const [chatVisible, setChatVisible] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'Bot', text: 'Chào bạn! Tôi có thể giúp gì?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const BASE_URL = "http://localhost/Bản%20sao%20mypham%202/mypham-react";
  const GET_PRODUCTS_URL = `${BASE_URL}/controller/get_products.php`;
  // URL này dùng để lấy TẤT CẢ sản phẩm trong giỏ hàng, không chỉ count
  const GET_CART_ITEMS_URL = `${BASE_URL}/model/product.php`; 
  // Biến ADD_TO_CART_URL không còn được sử dụng ở trang này nữa

  // 1. Lấy dữ liệu sản phẩm từ PHP
  useEffect(() => {
    fetch(GET_PRODUCTS_URL)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, [GET_PRODUCTS_URL]);

  // 2. Hàm fetch giỏ hàng thô
  const fetchCartItems = useCallback(async () => {
    if (!currentUsername) {
        setCartItems([]);
        return;
    }

    try {
        const res = await axios.get(GET_CART_ITEMS_URL, {
            params: { username: currentUsername },
            withCredentials: true
        });
        
        if (Array.isArray(res.data)) {
          // Chỉ lưu trữ mảng dữ liệu giỏ hàng thô
          setCartItems(res.data);
        } else {
            setCartItems([]);
        }
    } catch (err) {
        console.error("Lỗi fetch dữ liệu giỏ hàng:", err);
        setCartItems([]);
    }
  }, [currentUsername, GET_CART_ITEMS_URL]);

  // Tính toán tổng số lượng trong giỏ hàng (Total Quantity)
  const totalQuantity = useMemo(() => {
      // Tính toán tổng số lượng từ state cartItems
      return cartItems.reduce((sum, item) => sum + Number(item.Soluong || 0), 0);
  }, [cartItems]);


  useEffect(() => {
    // Gọi hàm fetchCartItems khi component mount hoặc username thay đổi
    fetchCartItems();
  }, [currentUsername, fetchCartItems]); 

  // 🛑 Đã loại bỏ hàm handleAddToCart vì không còn nút thêm giỏ hàng ở đây

  const handleAddChatMessage = (e) => {
    if (e.key === 'Enter' && chatInput.trim() !== '') {
      setChatMessages([
        ...chatMessages,
        { sender: 'Bạn', text: chatInput },
        { sender: 'Bot', text: 'Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm.' }
      ]);
      setChatInput('');
    }
  };

  return (
    <>
      <Navbar total_quantity={totalQuantity} />

      <style>{`
        .products {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
        }
        /* ⚡ THÊM HIỆU ỨNG HOVER CHO SẢN PHẨM ⚡ */
        .product-link {
          text-decoration: none; /* Bỏ gạch chân link */
          color: inherit; /* Giữ màu chữ */
        }
        .product {
          width: 250px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background-color:#ffe6f0;
          border-radius:10px;
          padding:15px;
          text-align:center;
          box-sizing:border-box;
          cursor: pointer; /* Thêm con trỏ để báo hiệu click được */
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .product:hover {
          transform: translateY(-5px); /* Hiệu ứng nhấc lên */
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        .product img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 10px;
        }
        .btn-pink { background-color:#ff66a3; color:#fff; border:none; }
        .btn-pink:hover { background-color:#ff3399; color:#fff; }
        .partners { background-color: #fff0f5; padding: 40px 0; text-align: center; } 
        .partners h2 { color: #ff66a3; margin-bottom: 30px; } 
        .partner-logos { display: flex; flex-wrap: wrap; justify-content: center; gap: 30px; } 
        .partner-logos .partner { width: 150px; height: 100px; overflow: hidden; border-radius: 10px; border: 1px solid #ffb3cc; background-color: #fff; display: flex; align-items: center; justify-content: center; padding: 10px; } 
        .partner-logos .partner img { max-width: 100%; max-height: 100%; object-fit: contain; }

        #chat-button { position: fixed; bottom: 20px; right: 20px; background-color: #ff6699; color: #fff; border: none; border-radius: 50%; width: 60px; height: 60px; font-size: 24px; cursor: pointer; }
        #chat-box { display: ${chatVisible ? 'block' : 'none'}; position: fixed; bottom: 90px; right: 20px; width: 300px; max-height: 400px; border: 1px solid #ccc; background: #fff; border-radius: 10px; overflow: hidden; }
        #chat-box header { background-color: #ff6699; color: #fff; padding: 10px; }
        #chat-box .messages { height: 250px; overflow-y: auto; padding: 10px; }
        #chat-box input { width: 100%; border: none; border-top: 1px solid #ccc; padding: 10px; box-sizing: border-box; }
        .divider { height: 3px; width: 70%; background-color: #ff66a3; margin: 20px auto; border-radius: 5px; }

        /* 🛑 XÓA cart-action */
      `}</style>
      <br></br>
      <div className="d-flex justify-content-center mt-3">
        <video
          src="/serum.mp4"
          type="video/mp4"
          autoPlay
          muted
          loop
          style={{ width: '90%', height: '500px', objectFit: 'cover', borderRadius: '10px' }}
        >
          Trình duyệt của bạn không hỗ trợ thẻ video.
        </video>
      </div>



      {/* Các loại sản phẩm */}
      <div className="container mt-5">
        <h1 className="text-center mb-4">Các loại sản phẩm</h1>
        <div className="divider"></div>

        <div className="products">
          {products.length > 0 ? (
            products.map((row) => (
              // ⚡ Bọc toàn bộ card sản phẩm bằng Link ⚡
              <Link to={`/product/${row.id}`} key={row.id} className="product-link">
                <div className="product card p-3 text-center">
                  <img src={row.product_image} alt={row.product_name} className="img-fluid mb-2" />
                  <h5>{row.product_name}</h5>
                  <p>Giá: {row.product_price} VNĐ</p>
                  {/* 🛑 XÓA khối cart-action */}
                </div>
              </Link>
            ))
          ) : (
            <p>Không có sản phẩm nào để hiển thị</p>
          )}
        </div>
      </div>

      <div className="divider"></div>

      {/* Đối tác & Thành tựu công ty */}
      <div className="partners mt-5">
        <h2>Đối tác & Thành tựu công ty</h2>
        <div className="partner-logos">
          {/* Sửa lại đường dẫn ảnh cho phù hợp với thư mục gốc nếu cần */}
          <div className="partner"><img src="/media/ct1.jpg" alt="Đối tác 1" /></div>
          <div className="partner"><img src="media/ct2.jpg" alt="Đối tác 2" /></div>
          <div className="partner"><img src="media/co.jpg" alt="Đối tác 3" /></div>
          <div className="partner"><img src="media/ct3.jpg" alt="Đối tác 4" /></div>
          <div className="partner"><img src="media/ct4.jpg" alt="Đối tác 5" /></div>
        </div>
      </div>

      <Footer />

      {/* Chat Box */}
      <button id="chat-button" onClick={() => setChatVisible(!chatVisible)}>
        <i className="bi bi-chat-dots-fill"></i>
      </button>
      <div id="chat-box" style={{ display: chatVisible ? 'block' : 'none' }}>
        <header>Hỗ trợ trực tuyến</header>
        <div className="messages" id="chat-messages">
          {chatMessages.map((msg, index) => (
            <div key={index}><strong>{msg.sender}:</strong> {msg.text}</div>
          ))}
        </div>
        <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={handleAddChatMessage} placeholder="Nhập tin nhắn..." />
      </div>
    </>
  );
};

export default Home;