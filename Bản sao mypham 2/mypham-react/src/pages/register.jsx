import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost/mypham%202/mypham-react/controller/dangky.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      );

      const data = await response.json();

      if (data.status === "success") {
        alert(data.message);
        navigate("/dangnhap");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.log(err);
      alert("Lỗi server, vui lòng thử lại!");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{
        margin: "80px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "15px",
        width: "360px",
        boxShadow: "0 8px 25px rgba(255,182,193,0.5)",
        textAlign: "center"
      }}>
        <h1 style={{ color: "#ff69b4", marginBottom: "20px" }}>Đăng Ký</h1>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label>Tên đăng nhập:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ffcce0" }}
            />
          </div>
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label>Mật khẩu:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ffcce0" }}
            />
          </div>
          <button type="submit" style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(to right, #ff9ec4, #ff6fae)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer"
          }}>Đăng ký ngay</button>
        </form>
        <p style={{ marginTop: "15px" }}>
          Đã có tài khoản? <Link to="/dangnhap" style={{ color: "#ff6fae" }}>Đăng nhập</Link>
        </p>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
