import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const DangNhap = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "http://localhost/Bản sao mypham 2/mypham-react/controller/dangnhap.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include", // thêm dòng này để gửi cookie session
          body: JSON.stringify({ username, password }),
        }
      );
      
      // Xử lý response để lấy dữ liệu JSON
      // Nếu response không OK (ví dụ: 401, 400), ta vẫn đọc được data.message từ server
      // Nếu lỗi network (CORS, server down) thì sẽ nhảy vào catch
      const data = await response.json(); 

      // START: Vị trí thêm logic lưu username vào localStorage
      if (data.status === "success") {
        alert(data.message);
        // THÊM DÒNG NÀY ĐỂ LƯU TÊN NGƯỜI DÙNG VÀO LOCAL STORAGE
        localStorage.setItem("user_name", username); 
        navigate("/");
      } else {
        alert(data.message);
      }
      // END: Vị trí thêm logic lưu username vào localStorage

    } catch (err) {
      console.error(err);
      alert("Lỗi server, vui lòng thử lại!");
    }
  };
  

  return (
    <div>
      <Navbar />
      <div className="login-container">
        <h1 className="mau">Đăng Nhập</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Tên Đăng Nhập:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Mật Khẩu:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <button type="submit">Gửi</button>
          </div>
        </form>
        <p className="register-link">
          Chưa có tài khoản? <Link to="/register">Đăng ký ngay!</Link>
        </p>
      </div>
      <Footer />

      <style>{`
        .login-container {
          margin: 80px auto;
          background: white;
          padding: 20px;
          border-radius: 5px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          width: 300px;
        }
        h1.mau { text-align: center; color: #ff8fab; margin-bottom: 20px; }
        .form-group { margin-bottom: 15px; }
        .form-group label { display: block; margin-bottom: 5px; color: #ff8fab; font-weight: bold; }
        .form-group input { width: 100%; padding: 10px; border: 1px solid #ffd6e0; border-radius: 4px; box-sizing: border-box; }
        .form-group button { width: 100%; padding: 10px; background-color: #ffd6e0; border: none; color: white; border-radius: 4px; cursor: pointer; font-weight: bold; }
        .form-group button:hover { background-color: #ffb6c1; }
        .register-link { text-align: center; margin-top: 10px; }
        .register-link a { color: #ff8fab; text-decoration: none; }
        .register-link a:hover { text-decoration: underline; }
      `}</style>
    </div>
  );
};

export default DangNhap;