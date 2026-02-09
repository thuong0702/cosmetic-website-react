// Footer.jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Footer = () => {
  return (
    <footer className="bg-pink text-center text-lg-start" style={{ backgroundColor: '#ffd6e0' }}>
      <div className="container p-4">
        <div className="row mb-3">
          <div className="col text-center footer-social">
            {/* Các icon xã hội */}
            <a href="#" target="_blank" className="me-3" rel="noreferrer">
              <i className="bi bi-facebook" style={{ fontSize: '1.9rem' }}></i>
            </a>
            <a href="#" target="_blank" className="me-3" rel="noreferrer">
              <i className="bi bi-instagram" style={{ fontSize: '1.9rem' }}></i>
            </a>
            <a href="#" target="_blank" className="me-3" rel="noreferrer">
              <i className="bi bi-youtube" style={{ fontSize: '1.9rem' }}></i>
            </a>
            <a href="#" target="_blank" className="me-3" rel="noreferrer">
              <i className="bi bi-github" style={{ fontSize: '1.9rem' }}></i>
            </a>
          </div>
        </div>

        <div className="row">
  {/* Column 1 */}
  <div className="col-lg-3 col-md-6 mb-4">
    <h5>Chăm sóc da</h5>
    <ul className="list-unstyled mb-0">
      <li><a href="#!" className="text-dark">Son</a></li>
      <li><a href="#!" className="text-dark">Phấn má</a></li>
      <li><a href="#!" className="text-dark">Bảng mắt</a></li>
      <li><a href="#!" className="text-dark">Sữa tắm</a></li>
    </ul>
  </div>
  {/* Column 2 */}
  <div className="col-lg-3 col-md-6 mb-4">
    <h5>Trang điểm</h5>
    <ul className="list-unstyled mb-0">
      <li><a href="#!" className="text-dark">Dầu gội</a></li>
      <li><a href="#!" className="text-dark">Dầu xả</a></li>
      <li><a href="#!" className="text-dark">Tẩy tế bào chết</a></li>
      <li><a href="#!" className="text-dark">Dưỡng ẩm</a></li>
    </ul>
  </div>
  {/* Column 3 */}
  <div className="col-lg-3 col-md-6 mb-4">
    <h5>Dầu gội</h5>
    <ul className="list-unstyled mb-0">
      <li><a href="#!" className="text-dark">Cologen</a></li>
      <li><a href="#!" className="text-dark">Mặt nạ</a></li>
      <li><a href="#!" className="text-dark">Nước hoa hồng</a></li>
      <li><a href="#!" className="text-dark">Gôm</a></li>
    </ul>
  </div>
  {/* Column 4 */}
  <div className="col-lg-3 col-md-6 mb-4">
    <h5>Sữa tắm</h5>
    <ul className="list-unstyled mb-0">
      <li><a href="#!" className="text-dark">Dove</a></li>
      <li><a href="#!" className="text-dark">Cocon</a></li>
      <li><a href="#!" className="text-dark">Colie</a></li>
      <li><a href="#!" className="text-dark">Dior</a></li>
    </ul>
  </div>
</div>

        <p className="text-center mt-3">
          Nếu bạn cần hỗ trợ, hãy gọi: <a href="tel:+84123456789" className="text-dark fw-bold">+84 987761068</a>
        </p>
      </div>

      <div className="text-center p-3" style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}>
        © 2024 Copyright: <a href="#" className="text-dark fw-bold">Mỹ phẩm Japan</a>
      </div>
    </footer>
  );
};

export default Footer;
