// HuongDan.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const HuongDan = () => {
  const steps = [
    {
      title: "Bước 1: Đăng Nhập",
      text: "Truy cập vào trang chủ và sử dụng thanh tìm kiếm để tìm các sản phẩm mà bạn muốn mua. Bạn có thể nhập tên sản phẩm hoặc chọn các danh mục như chăm sóc da, trang điểm, nước hoa, v.v.",
      images: ["media/1.png", "media/3.png"],
    },
    {
      title: "Bước 2: Tìm kiếm sản phẩm",
      text: "Truy cập vào trang chủ và sử dụng thanh tìm kiếm để tìm các sản phẩm mà bạn muốn mua.",
      images: ["media/2.png"],
    },
    {
      title: "Bước 3: Xem thông tin sản phẩm",
      text: "Nhấn vào sản phẩm để xem chi tiết. Tại đây, bạn sẽ thấy thông tin về thành phần, cách sử dụng, và đánh giá từ người dùng khác.",
      images: ["media/sd.jpg"],
    },
    {
      title: "Bước 4: Thêm sản phẩm vào giỏ hàng",
      text: 'Nhấn vào nút "Thêm vào giỏ hàng". Bạn có thể điều chỉnh số lượng nếu cần.',
      images: ["media/N.png"],
    },
    {
      title: "Bước 5: Kiểm tra giỏ hàng",
      text: "Nhấn vào biểu tượng giỏ hàng để kiểm tra lại. Đảm bảo số lượng, giá tiền và sản phẩm đã chính xác.",
      images: ["media/2.png"],
    },
    {
      title: "Bước 6: Nhập thông tin giao hàng",
      text: "Điền đầy đủ thông tin giao hàng như họ tên, địa chỉ, số điện thoại và chọn phương thức thanh toán.",
      images: ["media/1.png"],
    },
    {
      title: "Bước 7: Xác nhận và đặt hàng",
      text: "Kiểm tra lại các thông tin lần cuối và nhấn nút 'Đặt hàng'. Bạn sẽ nhận được một email xác nhận đơn hàng. Đơn hàng sẽ được giao đến bạn trong vòng từ 3 đến 5 ngày làm việc.",
      images: ["media/N.png"],
    },
  ];

  return (
    <div>
      <Navbar />

      <style>{`
        body { font-family: Arial, sans-serif; background-color: rgb(241,235,227); line-height: 1.6; }
        .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
        h1, h2 { color: #333; }
        .step { margin-bottom: 20px; padding: 10px; border: 1px solid #ddd; border-radius: 5px; background-color: white; }
        .step img { width: 100%; height: auto; margin-top: 10px; }
        .hi { background-color: rgb(243,206,243); padding: 20px; margin-top: 20px; }
      `}</style>

      <div className="container">
        <h1>Hướng Dẫn Đặt Hàng Mỹ Phẩm</h1>
        <p>
          Chào mừng bạn đến với cửa hàng mỹ phẩm của chúng tôi! Dưới đây là hướng dẫn từng bước để giúp bạn dễ dàng đặt hàng và nhận sản phẩm tận nơi.
        </p>

        {steps.map((step, index) => (
          <div className="step" key={index}>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
            {step.images.map((imgSrc, i) => (
              <img key={i} src={imgSrc} alt={step.title} />
            ))}
          </div>
        ))}

        <p>
          Chúc bạn có trải nghiệm mua sắm thú vị! Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ với bộ phận hỗ trợ của chúng tôi.
        </p>

        <div className="hi">
          {/* Footer render ngoài layout */}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HuongDan;
