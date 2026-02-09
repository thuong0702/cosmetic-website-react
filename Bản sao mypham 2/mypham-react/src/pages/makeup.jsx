// pages/MakeupPage.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const productsData = [
  { id: 1, name: "Combor Dior", price: 2000000, image: "media/c1.jpg" },
  { id: 2, name: "Combor Hela", price: 200000, image: "media/c2.jpg" },
  { id: 3, name: "Combor Hồng", price: 250000, image: "media/c3.jpg" },
  { id: 4, name: "Combor Kara", price: 150000, image: "media/c4.jpg" },
  { id: 5, name: "Combor", price: 250000, image: "media/c5.jpg" },
  { id: 6, name: "Combo Hoa Biếc", price: 250000, image: "media/c6.jpg" },
  { id: 7, name: "Combo Hobeba", price: 100000, image: "media/c5.jpg" },
  { id: 8, name: "Combo Zy", price: 160000, image: "media/c3.jpg" },
  { id: 9, name: "Bombo Conno", price: 2000000, image: "media/c6.jpg" },
  { id: 10, name: "Combo Hela", price: 200000, image: "media/c6.jpg" },
  { id: 11, name: "Combo Hồng", price: 250000, image: "media/c2.jpg" },
  { id: 12, name: "Combo Kara", price: 150000, image: "media/c3.jpg" },
];

const MakeupPage = () => {
  // Quản lý số lượng mỗi sản phẩm
  const [quantities, setQuantities] = useState(
    productsData.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
  );

  const addToCart = (productName, quantity) => {
    alert(`Đã thêm ${quantity} sản phẩm ${productName} vào giỏ hàng!`);
  };

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value });
  };

  return (
    <div>
      <Navbar />

      {/* Banner */}
      <div className="flex-container" style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "10px", backgroundColor: "#ccc" }}>
        <img src="media/makeupban.jpg" alt="Banner Makeup" style={{ width: "100%", height: "450px", objectFit: "cover" }} />
        <span style={{ fontSize: "100px", fontWeight: "bold", color: "#dd4b4b", letterSpacing: "2px" }}></span>
      </div>
      <hr style={{ height: "3px", backgroundColor: "black", border: "none", margin: "20px 0" }} />

      {/* Sản phẩm */}
      <section className="products" style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", margin: "0 20px" }}>
        {productsData.map((product) => (
          <div key={product.id} className="product" style={{ width: "22%", border: "1px solid #ddd", borderRadius: "8px", padding: "15px", textAlign: "center", backgroundColor: "#f9f9f9", boxShadow: "0px 4px 8px rgba(0,0,0,0.1)" }}>
            <img src={product.image} alt={product.name} style={{ width: "100%", height: "250px", borderRadius: "8px", objectFit: "cover", marginBottom: "10px" }} />
            <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>{product.name}</h3>
            <p style={{ fontSize: "16px", color: "#666", marginBottom: "12px" }}>Giá: {product.price.toLocaleString()} VNĐ</p>
            
            <label>Số lượng:</label>
            <input
              type="number"
              min={1}
              value={quantities[product.id]}
              onChange={(e) => handleQuantityChange(product.id, e.target.value)}
              style={{ width: "40px", marginLeft: "5px", marginBottom: "10px" }}
            />
            <button
              onClick={() => addToCart(product.name, quantities[product.id])}
              style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}
            >
              <img src="media/giohong.png" alt="Giỏ Hàng" style={{ width: "40px", height: "40px" }} />
            </button>
          </div>
        ))}
      </section>

      <div className="hi" style={{ backgroundColor: "rgb(243, 206, 243)", marginTop: "30px" }}>
        <Footer />
      </div>
    </div>
  );
};

export default MakeupPage;
