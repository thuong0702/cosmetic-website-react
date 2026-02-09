// Kcn.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar"; // Giả sử bạn đã có Navbar
import Footer from "../components/Footer"; // Giả sử bạn đã có Footer
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
const productsData = [
  { id: 1, name: "Kcn Dior", price: "2.000.000 VNĐ", img: "media/kcn4.jpg" },
  { id: 2, name: "Combor hela", price: "200.000 VNĐ", img: "media/kcn1.jpg" },
  { id: 3, name: "Combor hồng", price: "250.000 VNĐ", img: "media/kcn2.jpg" },
  { id: 4, name: "Combor kara", price: "150.000 VNĐ", img: "media/kcn4.jpg" },
  { id: 5, name: "Combor", price: "250.000 VNĐ", img: "media/kcn2.jpg" },
  { id: 6, name: "Combo hoa biếc", price: "250.000 VNĐ", img: "media/kcn1.jpg" },
  { id: 7, name: "Combo hobeba", price: "100.000 VNĐ", img: "media/kcn4.jpg" },
  { id: 8, name: "Combo zy", price: "160.000 VNĐ", img: "media/kcn4.jpg" },
  { id: 9, name: "Bombo conno", price: "2.000.000 VNĐ", img: "media/kcn2.jpg" },
  { id: 10, name: "Combo hela", price: "200.000 VNĐ", img: "media/kcn4.jpg" },
  { id: 11, name: "Combo hồng", price: "250.000 VNĐ", img: "media/kcn1.jpg" },
  { id: 12, name: "Combo kara", price: "150.000 VNĐ", img: "media/kcn2.jpg" },
];

const Kcn = () => {
  const [quantities, setQuantities] = useState(
    productsData.reduce((acc, product) => {
      acc[product.id] = 1;
      return acc;
    }, {})
  );

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value });
  };

  const addToCart = (product) => {
    alert(`Đã thêm ${quantities[product.id]} sản phẩm: ${product.name} vào giỏ hàng.`);
  };

  return (
    <div>
      <Navbar />

      <style>{`
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(to right, #f5f5f5, #eaeaea);
          margin: 0;
          padding: 0;
        }
        .products {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 10px;
          margin: 0 20px;
        }
        .product {
          width: 22%;
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 15px;
          text-align: center;
          background-color: #f9f9f9;
          box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
        }
        .product img {
          width: 100%;
          height: 250px;
          border-radius: 8px;
          margin-bottom: 10px;
          object-fit: cover;
        }
        .product h3 {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 8px;
          color: #333;
        }
        .product p {
          font-size: 16px;
          color: #666;
          margin-bottom: 12px;
        }
        .product button {
          background-color: rgb(243, 243, 243);
          border: none;
          padding: 0px;
          border-radius: 1px;
          cursor: pointer;
        }
        .product button img {
          width: 40px;
          height: 40px;
        }
        .product button:hover {
          background-color: #f3a8cc;
        }
        .product input[type="number"] {
          width: 50px;
          padding: 5px;
          margin-bottom: 12px;
          text-align: center;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
        .hi {
          background-color: rgb(243, 206, 243);
        }
      `}</style>

      <hr />

      <section className="products">
        {productsData.map((product) => (
          <div className="product" key={product.id}>
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Giá: {product.price}</p>
            <label>Số lượng:</label>
            <input
              type="number"
              min="1"
              value={quantities[product.id]}
              onChange={(e) => handleQuantityChange(product.id, e.target.value)}
            />
            <button onClick={() => addToCart(product)}>
            <img src="media/giohong.png" alt="Giỏ Hàng" />
            </button>
          </div>
        ))}
      </section>

      <div className="hi">
        <Footer />
      </div>
    </div>
  );
};

export default Kcn;
