// GioiThieu.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const GioiThieu = () => {
  return (
    <div>
      <Navbar />

      <style>{`
        body { font-family: Arial, sans-serif; background: linear-gradient(to right, #f5f5f5, #eaeaea); margin: 0; padding: 0; }
        .anh { height: 500px; width: 100%; object-fit: cover; margin-bottom: 20px; }
        .thanh { font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif; text-align: center; font-size: 40px; margin: 20px 0; }
        .hi { background-color: rgb(216,152,216); padding: 20px; margin-top: 20px; }
        .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .table td { vertical-align: top; padding: 10px; font-family:'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif; font-size: 18px; border: 1px solid #fff; }
        .img { width: 100%; height: 100%; object-fit: cover; }
        .chu { font-family:'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif; font-size: 18px; }
      `}</style>

      <h1 className="thanh">GIỚI THIỆU</h1>
      <img src="media/gt1.jpg" className="anh" alt="Giới thiệu" />

      <h5 className="chu">
        Trang web mỹ phẩm của chúng tôi là nơi cung cấp mọi thông tin bạn cần về sản phẩm làm đẹp, từ thành phần, công dụng đến hướng dẫn sử dụng, giúp bạn dễ dàng tìm được sản phẩm phù hợp nhất cho làn da của mình. Với thiết kế tinh tế và tối giản, chúng tôi muốn mang đến cho bạn trải nghiệm mua sắm thoải mái và đáng tin cậy.
        <br /><br />
        <strong>Tính năng chính của trang web chúng tôi:</strong><br />
        Giới thiệu Sản phẩm - Bạn sẽ tìm thấy thông tin chi tiết về từng sản phẩm, thành phần và lợi ích cho mọi loại da.<br />
        Tư vấn Chăm sóc Da - Chúng tôi chia sẻ kiến thức và các mẹo từ chuyên gia, giúp bạn xây dựng quy trình chăm sóc da phù hợp.<br />
        Đánh giá và Nhận xét - Đọc đánh giá thực tế từ những khách hàng khác để có cái nhìn chân thực về chất lượng sản phẩm.<br />
        Mua Sắm Trực Tuyến - Dễ dàng đặt hàng với nhiều lựa chọn thanh toán và dịch vụ giao hàng nhanh chóng.<br />
        Chính sách Hỗ trợ Khách hàng - Bao gồm thông tin liên hệ, chính sách đổi trả và các chương trình ưu đãi hấp dẫn.
      </h5>

      <table className="table">
        <tbody>
          <tr>
            <td>
              Nhật Bản, một đất nước nổi tiếng với nền văn hóa lâu đời và sự hài hòa giữa truyền thống và hiện đại, không chỉ là cái nôi của nghệ thuật, ẩm thực mà còn là nơi phát triển ngành mỹ phẩm với các nguyên liệu thiên nhiên độc đáo. Với địa hình đa dạng, từ núi non trùng điệp đến biển cả rộng lớn, Nhật Bản được thiên nhiên ưu đãi với nhiều tài nguyên quý giá. Những nguồn tài nguyên này, khi được khai thác khéo léo và kết hợp cùng công nghệ hiện đại, đã trở thành bí quyết dưỡng da và chăm sóc sắc đẹp được người Nhật ưa chuộng qua bao thế hệ.
              <br /><br />
              Ngành mỹ phẩm Nhật Bản đặc biệt chú trọng vào các nguyên liệu thiên nhiên, không chỉ vì tính an toàn và hiệu quả mà còn thể hiện sự tôn trọng đối với thiên nhiên. Những thành phần như gạo, trà xanh, đậu nành, và tảo biển từ lâu đã được sử dụng để tạo ra các sản phẩm chăm sóc da, bởi chúng không chỉ dưỡng ẩm mà còn làm sáng và bảo vệ da khỏi tác động của môi trường.
            </td>
            <td><img src="media/nhat.jpg" className="img" alt="Nhật Bản" /></td>
          </tr>
          <tr>
            <td><img src="media/nhammay.jpg" className="img" alt="Nhà máy" /></td>
            <td>
              Nhà máy sản xuất mỹ phẩm đạt tiêu chuẩn cao với các đặc điểm chính:
              <ul>
                <li>Công nghệ Hiện đại - Trang bị thiết bị tiên tiến đảm bảo chất lượng sản phẩm.</li>
                <li>Kiểm Soát Chất Lượng Chặt Chẽ - Quy trình nghiêm ngặt trong từng khâu sản xuất.</li>
                <li>Phòng Sạch Đạt Chuẩn - Môi trường vô trùng ngăn ngừa ô nhiễm.</li>
                <li>Nghiên cứu & Phát triển (R&D) - Phát triển công thức và kiểm tra an toàn sản phẩm.</li>
                <li>Đóng gói và Bảo quản - Đảm bảo sản phẩm luôn ở điều kiện tốt nhất.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td>
              Mỹ phẩm Nhật Bản nổi tiếng trên toàn cầu nhờ vào sự kết hợp giữa nguyên liệu thiên nhiên và công nghệ tiên tiến. Các sản phẩm thường chứa các thành phần truyền thống như trà xanh, gạo, đậu nành, và tảo biển – những nguyên liệu giàu dưỡng chất giúp nuôi dưỡng, bảo vệ và làm đẹp da. Mỹ phẩm Nhật chú trọng đến sự an toàn, nhẹ dịu và hiệu quả lâu dài, với quy trình kiểm soát chất lượng nghiêm ngặt. Sự tinh tế và chú trọng vào chi tiết trong từng sản phẩm đã giúp mỹ phẩm Nhật được yêu thích không chỉ ở châu Á mà còn trên toàn thế giới.
            </td>
            <td><img src="media/thongtin.jpg" className="img" alt="Thông tin" /></td>
          </tr>
        </tbody>
      </table>

      <div className="hi"></div>

      <Footer />
    </div>
  );
};

export default GioiThieu;
