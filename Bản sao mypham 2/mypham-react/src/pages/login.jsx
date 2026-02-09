import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  // ⭐ State của component
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ⭐ Hàm xử lý login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const payload = { username, password };

      const res = await axios.post(
        "http://localhost/mypham%202/mypham-react/controller/update_password.php",
        payload
      );

      console.log("Kết quả từ PHP:", res.data);

      if (res.data.status === "success") {
        // ⭐ Lưu user để menu biết
       localStorage.setItem("user_name", username);

        alert(res.data.message);
        window.location.href = "/"; // redirect về Home
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError("❌ Lỗi kết nối server");
      console.log(err);
    }
  };

  // ⭐ RETURN nằm trong component
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "100px auto",
        padding: "30px",
        background: "#ffd6e0",
        borderRadius: "12px",
      }}
    >
      <h2>Đăng nhập Admin</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form
        onSubmit={handleLogin}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          placeholder="Tên đăng nhập"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#ff8fab",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
          }}
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;
