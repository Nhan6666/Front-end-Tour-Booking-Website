import { useEffect } from "react";
import AOS from "aos";
import Viewer from "viewerjs";
import JustValidate from "just-validate";
import "aos/dist/aos.css";
import "viewerjs/dist/viewer.css";
import "../assets/css/style.css";

export default function TourList() {
  useEffect(() => {
    // Khởi tạo AOS
    AOS.init();

    // ViewerJS cho ảnh sản phẩm
    const tourImages = document.querySelectorAll(".inner-image");
    tourImages.forEach((imgBox) => new Viewer(imgBox));

    // Form Validate cho email
    const emailForm = document.querySelector("#email-form");
    if (emailForm) {
      const validator = new JustValidate("#email-form");
      validator
        .addField("#email-input", [
          { rule: "required", errorMessage: "Vui lòng nhập email!" },
          { rule: "email", errorMessage: "Email không hợp lệ!" },
        ])
        .onSuccess((event) => {
          console.log("Email đăng ký:", event.target.email.value);
        });
    }
  }, []);

  return (
    <div className="tour-list-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="inner-image">
          <img src="images/banner-6.jpg" alt="" />
        </div>
        <div className="inner-content">
          <div className="container">
            <div className="inner-wrap">
              <h1 className="inner-title">Tour Nước Ngoài</h1>
              <nav className="inner-links">
                <a href="#">Trang Chủ</a>
                <i className="fa-solid fa-angles-right"></i>
                <a href="#">Tour Nước Ngoài</a>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Section 9 */}
      <div className="section-9">
        <div className="container">
          <div className="inner-wrap">
            {/* Left Filter */}
            <div className="inner-left">
              <div className="inner-wrap-filter">
                <div className="box-filter">
                  <div className="inner-head">
                    <div className="inner-title">Bộ Lọc</div>
                    <i className="fa-solid fa-filter"></i>
                  </div>

                  <div className="inner-group">
                    <div className="inner-label">Điểm đi</div>
                    <select>
                      <option value="">-- Chọn điểm đi --</option>
                      <option>Hà Nội</option>
                      <option>Đà Nẵng</option>
                      <option>Nha Trang</option>
                    </select>
                  </div>

                  <div className="inner-group">
                    <div className="inner-label">Điểm đến</div>
                    <select>
                      <option value="">-- Chọn điểm đến --</option>
                      <option>Hà Nội</option>
                      <option>Đà Nẵng</option>
                      <option>Nha Trang</option>
                    </select>
                  </div>

                  <div className="inner-group">
                    <div className="inner-label">Ngày khởi hành</div>
                    <input type="date" />
                  </div>

                  <div className="inner-group">
                    <div className="inner-label">Số lượng hành khách</div>
                    <div className="inner-input-list">
                      {["Người lớn", "Trẻ em", "Em bé"].map((label, i) => (
                        <div className="inner-input-item" key={i}>
                          <div className="inner-input-label">{label}:</div>
                          <input type="number" defaultValue="0" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="inner-group">
                    <div className="inner-label">Mức giá</div>
                    <select>
                      <option value="">-- Chọn khoảng giá --</option>
                      <option>Dưới 1tr</option>
                      <option>Từ 1tr đến 3tr</option>
                      <option>Từ 3tr đến 6tr</option>
                      <option>Từ 6tr đến 10tr</option>
                      <option>Trên 10tr</option>
                    </select>
                  </div>

                  <button className="inner-button">Áp Dụng</button>
                </div>
              </div>
              <div className="inner-overlay"></div>
            </div>

            {/* Right Tour List */}
            <div className="inner-right">
              <div className="inner-info-1">
                <h2 className="inner-title">Tour Nước Ngoài</h2>
                <p className="inner-desc">
                  Du lịch Châu Á là châu lục lớn và đông dân nhất thế giới. Châu Á cũng có nhiều danh lam thắng cảnh đẹp tại một số quốc gia như Hàn Quốc, Nhật Bản, Trung Quốc, Việt Nam,... và VK Travel là nhà tổ chức du lịch chuyên nghiệp hàng đầu Châu Á, đã 5 lần liên tiếp nhận giải TTG Travel Awards.
                </p>
              </div>

              <div className="inner-info-2">
                <div className="inner-sort">
                  <div className="inner-label">Sắp xếp:</div>
                  <button>Giá tăng dần <i className="fa-solid fa-square-arrow-up-right"></i></button>
                  <button>Giá giảm dần <i className="fa-solid fa-square-arrow-up-right rotate-90"></i></button>
                  <button className="active">Khuyến mãi hot <i className="fa-solid fa-tag"></i></button>
                  <button>Xem nhiều <i className="fa-solid fa-eye"></i></button>
                </div>
                <div className="inner-total-item">
                  Tất cả: <b>101 Tour</b>
                </div>
                <button className="inner-button-filter">
                  Bộ Lọc <i className="fa-solid fa-filter"></i>
                </button>
              </div>

              {/* Danh sách tour */}
              <div className="inner-list-tour">
                {[...Array(6)].map((_, i) => (
                  <div className="product-item" key={i}>
                    <a href="#" className="inner-image">
                      <img src="images/product-1.png" alt="" />
                    </a>
                    <div className="inner-discount">
                      <i className="fa-solid fa-bolt"></i> GIẢM -30%
                    </div>
                    <div className="inner-content">
                      <h3 className="inner-title">
                        <a href="#">Hà Nội – Lào Cai – SaPa 4N3Đ</a>
                      </h3>
                      <div className="inner-prices">
                        <div className="inner-price-old">13.650.000<span className="inner-unit">đ</span></div>
                        <div className="inner-price-new">9.550.000<span className="inner-unit">đ</span></div>
                      </div>
                      <div className="inner-desc">
                        <div>Mã Tour: <b>123456789</b></div>
                        <div>Ngày Khởi Hành: <b>22/07/2024</b></div>
                        <div>Thời Gian: <b>10 Ngày 9 Đêm</b></div>
                      </div>
                      <div className="inner-meta">
                        <div className="inner-rating">
                          <div className="inner-stars">
                            {Array(4).fill().map((_, j) => <i key={j} className="fa-solid fa-star"></i>)}
                            <i className="fa-regular fa-star"></i>
                          </div>
                          <div className="inner-number">(5)</div>
                        </div>
                        <div className="inner-stock">
                          <div className="inner-label">Số chỗ còn:</div>
                          <div className="inner-number">10</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Phân trang */}
              <div className="pagination">
                <button><i className="fa-solid fa-angles-left"></i></button>
                {[1, 2, 3, 4].map((n) => (
                  <button key={n} className={n === 1 ? "active" : ""}>{n}</button>
                ))}
                <button><i className="fa-solid fa-angles-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
