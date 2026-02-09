import React from "react";
import Navbar from "../components/Navbar"; // Giả sử bạn đã có Navbar
import Footer from "../components/Footer"; // Giả sử bạn đã có Footer
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';


const products = [
  { id: 1, name: "combo makeup", price: "2.000.000 VNĐ", img: "media/1.jpg" },
  { id: 2, name: "son hela", price: "200.000 VNĐ", img: "media/2.jpg" },
  { id: 3, name: "Phấn hồng", price: "250.000 VNĐ", img: "media/3.jpg" },
  { id: 4, name: "Mắt kara", price: "150.000 VNĐ", img: "media/4.jpg" },
  { id: 5, name: "Phấn mắt", price: "250.000 VNĐ", img: "media/5.jpg" },
  { id: 6, name: "Kem nền", price: "250.000 VNĐ", img: "media/6.jpg" },
  { id: 7, name: "Mihobeba", price: "100.000 VNĐ", img: "media/7.jpg" },
  { id: 8, name: "Son mezy", price: "160.000 VNĐ", img: "media/8.jpg" },
];

const NewSP = () => {
  const addToCart = (name, quantity) => {
    alert(`Thêm ${quantity} sản phẩm ${name} vào giỏ hàng!`);
  };

  return (
    <>
      <style>
        {`
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(to right, #f5f5f5, #eaeaea);
            margin: 0;
            padding: 0;
          }
          .marquee {
            padding: 10px;
            background: #ffe6f0;
            text-align: center;
          }
          .flex-container {
            text-align: center;
            margin-top: 20px;
          }
          .flex-container img {
            width: 500px;
          }
          .flex-container span {
            font-size: 40px;
            font-weight: bold;
            color: #dd4b4b;
            letter-spacing: 2px;
          }
          .custom-hr {
            border: none;
            height: 3px;
            background-color: black;
            margin: 20px 0;
          }
          .products {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
            margin: 0 20px;
          }
          .product {
            width: 22%;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
            background-color: #f9f9f9;
            box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
          }
          .product img {
            width: 100%;
            height: 250px;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 10px;
          }
          .product h3 {
            font-size: 18px;
            font-weight: bold;
            color: #333;
          }
          .product p {
            font-size: 16px;
            color: #666;
            margin-bottom: 12px;
          }
          .product button {
            background-color: #f3f3f3;
            border: none;
            border-radius: 4px;
            cursor: pointer;
          }
          .product button img {
            width: 40px;
            height: 40px;
          }
          .product input[type="number"] {
            width: 40px;
            margin-bottom: 10px;
            text-align: center;
            border: 1px solid #ddd;
            border-radius: 4px;
          }
        `}
      </style>

      <Navbar />
      <div className="marquee">
        [こんにちは！] Chào mừng bạn đến với thế giới mỹ phẩm Japan của shop Nguyen Thuong, chúc bạn có một trải nghiệm mua sắm thật vui vẻ ＜３
      </div>

      <div className="flex-container">
        <img src="media/mau.png" alt="Logo Thời Trang" />
        <span>New sản phẩm</span>
      </div>
      <hr className="custom-hr" />

      <section className="products">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Giá: {product.price}</p>
            <label>Số lượng:</label>
            <input type="number" min="1" defaultValue="1" id={`quantity-${product.id}`} />
            <button
              onClick={() =>
                addToCart(
                  product.name,
                  document.getElementById(`quantity-${product.id}`).value
                )
              }
            >
              <img src="media/giohong.png" alt="Giỏ Hàng" />
            </button>
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
};

export default NewSP;
