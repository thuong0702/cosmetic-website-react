import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../assets/style.css";

const API_PRODUCT = "http://localhost/mypham%202/mypham-react/src/controller/product_controller.php";

const EditProduct = () => {
  const { id } = useParams(); // Lấy id từ URL
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    product_name: "",
    product_price: "",
    quantity: "",
    product_image: null,
    current_image: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  // Lấy dữ liệu sản phẩm theo id
  const fetchProduct = async () => {
    try {
      const res = await axios.get(`${API_PRODUCT}?id=${id}`);
      if (res.data) {
        setProduct({
          product_name: res.data.product_name,
          product_price: res.data.product_price,
          quantity: res.data.quantity,
          product_image: null,
          current_image: res.data.product_image,
        });
      }
    } catch (err) {
      console.error("Lỗi fetch sản phẩm:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setProduct((prev) => ({ ...prev, product_image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("edit_id", id);
      formData.append("name", product.product_name);
      formData.append("price", product.product_price);
      formData.append("quantity", product.quantity);
      formData.append("old_image", product.current_image);
      if (product.product_image) {
        formData.append("image", product.product_image);
      }

      const res = await axios.post(API_PRODUCT, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setSuccessMessage("Cập nhật sản phẩm thành công!");
        setTimeout(() => {
          navigate("/admin"); // Quay về trang admin sau 1s
        }, 1000);
      } else {
        setSuccessMessage("Cập nhật thất bại!");
      }
    } catch (err) {
      console.error(err);
      setSuccessMessage("Lỗi server khi cập nhật sản phẩm!");
    }
  };

  return (
    <div className="edit-product-container">
      <h2>Chỉnh sửa sản phẩm</h2>
      {successMessage && <p className="success-message">{successMessage}</p>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Tên sản phẩm:</label>
        <input
          type="text"
          name="product_name"
          value={product.product_name}
          onChange={handleChange}
          required
        />

        <label>Giá:</label>
        <input
          type="number"
          name="product_price"
          value={product.product_price}
          onChange={handleChange}
          step="0.01"
          min="0"
          required
        />

        <label>Số lượng:</label>
        <input
          type="number"
          name="quantity"
          value={product.quantity}
          onChange={handleChange}
          min="1"
          required
        />

        <label>Hình ảnh hiện tại:</label><br />
        {product.current_image && (
          <img
            src={`http://localhost/mypham%202/mypham-react/public/${product.current_image}`}
            alt="Sản phẩm"
            style={{ maxWidth: "150px" }}
          />
        )}
        <br /><br />

        <label>Thay đổi hình ảnh (nếu có):</label>
        <input type="file" name="product_image" accept="image/*" onChange={handleFileChange} /><br /><br />

        <button type="submit">Cập nhật</button>
      </form>
      <br />
      <button onClick={() => navigate("/admin")}>Quay lại</button>
    </div>
  );
};

export default EditProduct;
