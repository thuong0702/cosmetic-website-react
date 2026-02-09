// Sale.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const products = [
  { id: 1, name: "combo makeup", oldPrice: "350.000 VND", newPrice: "300.000 VND", image: "media/mk.jpg" },
  { id: 2, name: "son hela", oldPrice: "250.000 VND", newPrice: "100.000 VND", image: "media/sonbong.jpg" },
  { id: 3, name: "Phấn hồng", oldPrice: "150.000 VND", newPrice: "100.000 VND", image: "media/sonbong.jpg" },
  { id: 4, name: "Mắt kara", oldPrice: "200.000 VND", newPrice: "100.000 VND", image: "media/mk.jpg" },
  { id: 5, name: "Phấn mắt", oldPrice: "350.000 VND", newPrice: "200.000 VND", image: "media/mk.jpg" },
  { id: 6, name: "Kem nền", oldPrice: "250.000 VND", newPrice: "100.000 VND", image: "media/mk.jpg" },
  { id: 7, name: "Mihobeba", oldPrice: "220.000 VND", newPrice: "110.000 VND", image: "media/mk.jpg" },
  { id: 8, name: "Son mezy", oldPrice: "200.000 VND", newPrice: "120.000 VND", image: "media/sonbong.jpg" },
  // Thêm các sản phẩm khác nếu cần
];

function Sale() {
  const addToCart = (name, quantity) => {
    alert(`Đã thêm ${quantity} sản phẩm "${name}" vào giỏ hàng!`);
  };

  return (
    <div>
      <Navbar />

      {/* CSS nguyên bản */}
      <style>{`
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(to right, #f5f5f5, #eaeaea);
          margin: 0;
          padding: 0;
        }
        .box-submenu ul { list-style: none; padding: 0; margin: 0; }
        .box-submenu ul li { padding: 10px 20px; }
        .box-submenu ul li:last-child { border-bottom: none; }
        .box-submenu ul li a { color: #ff66d9; text-decoration: none; transition: color 0.3s; }
        .box-submenu ul li:hover a { color: #ef4ef5; }
        .cart { color: white; padding: 10px 20px; background-color: rgb(240, 118, 179); border-radius: 30px; text-decoration: none; transition: background-color 0.3s; }
        .cart:hover { background-color: #d9539f; }
        .kieu1 { padding: 20px; text-align: center; color: salmon; font-weight: bold; margin-top: 10px; }
        .marquee-container { width: 100%; overflow: hidden; background-color: white; color: rgb(28,29,29); padding: 15px 0px; position: unset; box-sizing: border-box; font-family: 'Franklin Gothic Medium','Arial Narrow', Arial, sans-serif; letter-spacing: 2px; }
        .marquee { display: inline-block; white-space: nowrap; position: absolute; will-change: transform; animation: marquee 20s linear infinite; }
        @keyframes marquee { from { transform: translateX(100%); } to { transform: translateX(-100%); } }
        * { box-sizing: border-box; }
        body { font-family: Arial, sans-serif; }
        .products { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin: 0 20px; }
        .product { width: 22%; border: 1px solid #ddd; border-radius: 8px; padding: 15px; text-align: center; background-color: #f9f9f9; box-shadow: 0px 4px 8px rgba(0,0,0,0.1); }
        .product img { width: 100%; height: 250px; border-radius: 8px; margin-bottom: 10px; object-fit: cover; }
        .product h3 { font-size: 18px; font-weight: bold; margin-bottom: 8px; color: #333; }
        .product p { font-size: 16px; color: #666; margin-bottom: 12px; }
        .product button { background-color: rgb(243,243,243); border: none; padding: 0px; border-radius: 1px; cursor: pointer; }
        .product button img { width: 15px; height: 15px; }
        .product button:hover { background-color: #f3a8cc; }
        .old-price { text-decoration: line-through; color: red; }
        .new-price { font-weight: bold; color: green; }
        .product input[type="number"] { width: 50px; padding: 5px; margin-bottom: 12px; text-align: center; border: 1px solid #ddd; border-radius: 4px; }
        .hi { background-color: rgb(243,206,243); }
        .logo { width: 80px; display: flex; justify-content: flex-start; letter-spacing: 5px; border-radius: 50%; }
        .productst { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 20px; justify-content: center; }
        table { width: 100%; height: 250px; border-collapse: collapse; }
        th, td { border: 1px solid #c4dcf3; padding: 10px; text-align: center; width: 25%; }
        img { width: 100%; height: 100%; }
        tr:nth-child(even) { background-color: #f2f2f2; }
        .anh { width: 100%; height: 500px; }
        .thanh { background-color: rgb(52,194,194); text-align: center; }
      `}</style>

      <img src="media/sale5.jpg" className="anh" alt="Sale banner" />

      <table>
        <tbody>
          <tr>
            <td><img src="media/sale1.jpg" alt="" /></td>
            <td><img src="media/sale2.jpg" alt="" /></td>
            <td><img src="media/sale3.jpg" alt="" /></td>
            <td><img src="media/sale4.jpg" alt="" /></td>
          </tr>
        </tbody>
      </table>

      <h1 className="thanh">START SALE</h1>

      <section className="products">
        {products.map((product) => (
          <div key={product.id} className="product">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Giá cũ: <span className="old-price">{product.oldPrice}</span></p>
            <p>Giá mới: <span className="new-price">{product.newPrice}</span></p>
            <label>Số lượng:</label>
            <input type="number" min="1" defaultValue="1" style={{ width: "40px" }} id={`quantity-${product.id}`} />
            <button onClick={() => addToCart(product.name, document.getElementById(`quantity-${product.id}`).value)}>
              <img src="media/giohong.png" alt="Giỏ Hàng" style={{ width: "40px", height: "40px" }} />
            </button>
          </div>
        ))}
      </section>

      <hr className="custom-hr" />

      <div className="hi">
        <Footer />
      </div>
    </div>
  );
}

export default Sale;
