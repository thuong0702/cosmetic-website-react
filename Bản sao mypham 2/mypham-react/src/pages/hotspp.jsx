// hotspp.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const productsData = [
  { id: 1, name: "Combo makeup", price: 2000000, img: "media/mk.jpg" },
  { id: 2, name: "Son hela", price: 200000, img: "media/son1.jpg" },
  { id: 3, name: "Phấn hồng", price: 250000, img: "media/phấn hồng.jpg" },
  { id: 4, name: "Mắt kara", price: 150000, img: "media/chuốt mi.jpg" },
  { id: 5, name: "Phấn mắt", price: 250000, img: "media/phấn mắt.jpg" },
  { id: 6, name: "Kem nền", price: 250000, img: "media/kem nền.jpg" },
  { id: 7, name: "Mihobeba", price: 100000, img: "media/mi giả.jpg" },
  { id: 8, name: "Son mezy", price: 160000, img: "media/sonbong.jpg" },
];

const Hotspp = () => {
  const [quantities, setQuantities] = useState(
    productsData.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
  );
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = ["media/NEW1...jpg", "media/NEW2...jpg", "media/NEW3.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value });
  };

  const addToCart = (product) => {
    alert(`Đã thêm ${quantities[product.id]} x ${product.name} vào giỏ hàng`);
  };

  return (
    <div>
      <Navbar />
      <style>{`
  .slideshow { position: relative; width: 100%; max-height: 500px; overflow: hidden; margin-bottom: 20px; }
  .slides { width: 100%; display: none; object-fit: cover; }
  .slides.active { display: block; }
  .products { display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; }
  .product { background-color:#ffe6f0; border-radius:10px; padding:15px; text-align:center; width:23%; box-sizing:border-box; }
  .product img { height:200px; object-fit:contain; margin-bottom:10px; }
  .vien { text-align:center; margin:30px 0; }
  .chu { font-size: 32px; font-weight:bold; color:#ff3399; }
`}</style>


      {/* Slide show */}
      <div className="slideshow">
        {slides.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Slide ${index + 1}`}
            className={`slides ${index === slideIndex ? "active" : ""}`}
          />
        ))}
      </div>

      {/* Tiêu đề HOT SP */}
      <div className="vien">
        <p className="chu">HOT SP</p>
      </div>

      {/* Danh sách sản phẩm */}
      <section className="products">
        {productsData.map((product) => (
          <div className="product" key={product.id}>
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Giá: {product.price.toLocaleString()} VNĐ</p>
            <label htmlFor={`quantity-${product.id}`}>Số lượng:</label>
            <input
              type="number"
              id={`quantity-${product.id}`}
              min="1"
              value={quantities[product.id]}
              onChange={(e) =>
                handleQuantityChange(product.id, parseInt(e.target.value))
              }
              style={{ width: "40px" }}
            />
            <button onClick={() => addToCart(product)}>
              <img
                src="media/giohong.png"
                alt="Giỏ Hàng"
                style={{ width: "40px", height: "40px" }}
              />
            </button>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default Hotspp;
