import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Top Section */}
        <div className="inner-top">
          <div className="inner-title">
            Đăng ký ngay để không bỏ lỡ các chương trình của chúng tôi
          </div>

          <form action="" className="inner-form" id="email-form">
            <input
              id="email-input"
              name="email"
              type="email"
              placeholder="Nhập email của bạn..."
            />
            <button type="submit">Đăng Ký Ngay</button>
          </form>
        </div>

        {/* Middle Section */}
        <div className="inner-middle">
          <div className="inner-links">
            <Link to="/" className="active">Trang Chủ</Link>
            <Link to="/tours-list">Tour Trong Nước</Link>
            <Link to="/tours-list">Tour Nước Ngoài</Link>
            <a href="#">Tin Tức</a>
            <a href="#">Liên Hệ</a>
          </div>

          <div className="inner-socials">
            <a href="#" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="inner-bottom">
          <div className="inner-copyright">
            © 2024 28Tech. All rights reserved.
          </div>

          <a href="#" className="inner-logo">
            <img src="/images/logo.png" alt="Logo" />
          </a>

          <div className="inner-links">
            <a href="#">Điều khoản dịch vụ</a>
            <a href="#">Chính sách bảo mật</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
