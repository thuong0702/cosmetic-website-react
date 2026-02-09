import React from "react";
import Navbar from "../components/Navbar"; // Giả sử bạn đã có Navbar
import Footer from "../components/Footer"; // Giả sử bạn đã có Footer
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const productsData = [
  { id: 1, name: "Son Dior", price: "2.000.000", image: "media/s1.jpg" },
  { id: 2, name: "Son Hela", price: "200.000", image: "media/s2.jpg" },
  { id: 3, name: "Son Hồng", price: "250.000", image: "media/s3.jpg" },
  { id: 4, name: "Son Kara", price: "150.000", image: "media/s4.jpg" },
  { id: 5, name: "Son Mắt", price: "250.000", image: "media/s5.jpg" },
  { id: 6, name: "Son Nền", price: "250.000", image: "media/s6.jpg" },
  { id: 7, name: "Son Hobeba", price: "100.000", image: "media/s7.jpg" },
  { id: 8, name: "Son Mezy", price: "160.000", image: "media/s8.jpg" },
];

const SonPage = () => {

  const addToCart = (productName, quantity) => {
    alert(`Đã thêm ${quantity} sản phẩm ${productName} vào giỏ hàng!`);
  };

  return (
    <div>
      <Navbar />

      <div className="flex-container" style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "10px", backgroundColor: "#ccc" }}>
      <img src="media/ban.jpg" alt="Logo Thời Trang" style={{ width: "100%", height: "500px", objectFit: "cover" }} />

        <span style={{ fontSize: "100px", fontWeight: "bold", color: "#dd4b4b", letterSpacing: "2px" }}></span>
      </div>
      <hr />

      <section className="products" style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", margin: "0 20px" }}>
        {productsData.map((product) => (
          <div className="product" key={product.id} style={{ width: "22%", border: "1px solid #ddd", borderRadius: "8px", padding: "15px", textAlign: "center", backgroundColor: "#f9f9f9", boxShadow: "0px 4px 8px rgba(0,0,0,0.1)" }}>
            <img src={product.image} alt={product.name} style={{ width: "100%", height: "250px", borderRadius: "8px", marginBottom: "10px", objectFit: "cover" }} />
            <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>{product.name}</h3>
            <p style={{ fontSize: "16px", color: "#666", marginBottom: "12px" }}>Giá: {product.price} VNĐ</p>
            <label>Số lượng:</label>
            <input type="number" defaultValue={1} min={1} style={{ width: "40px", marginLeft: "5px", marginBottom: "10px" }} id={`quantity-${product.id}`} />
            <button
              className="btn btn-pink btn-sm"
              onClick={() => addToCart(product.name, document.getElementById(`quantity-${product.id}`).value)}
              style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}
            >
              <img src="media/giohong.png" alt="Giỏ Hàng" style={{ width: "40px", height: "40px" }} />
            </button>
          </div>
        ))}
      </section>

      <div className="hi" style={{ backgroundColor: "rgb(243, 206, 243)" }}>
        <Footer />
      </div>
    </div>
  );
};

export default SonPage;
