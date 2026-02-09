import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Xóa thông tin user
    localStorage.removeItem("user_name");
    sessionStorage.clear(); // ⭐ Thêm dòng này để chắc chắn xoá mọi session frontend

    // Chuyển hướng về trang đăng nhập
    navigate("/dangnhap");
  }, [navigate]);

  return null;
};

export default Logout;
