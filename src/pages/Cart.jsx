import { useEffect } from "react";
import AOS from "aos";
import Viewer from "viewerjs";
import JustValidate from "just-validate";
import "aos/dist/aos.css";
import "viewerjs/dist/viewer.css";
import "../assets/css/style.css";

export default function Cart() {
  useEffect(() => {
    // AOS
    AOS.init();

    // Form: Coupon
    const couponForm = document.querySelector("#coupon-form");
    if (couponForm) {
      const validator = new JustValidate("#coupon-form");
      validator
        .addField("#coupon-input", [
          { rule: "required", errorMessage: "Vui lòng nhập mã giảm giá!" },
        ])
        .onSuccess((event) => {
          const coupon = event.target.coupon.value;
          console.log("Mã giảm giá:", coupon);
        });
    }

    // Form: Order
    const orderForm = document.querySelector("#order-form");
    if (orderForm) {
      const validator = new JustValidate("#order-form");
      validator
        .addField("#full-name-input", [
          { rule: "required", errorMessage: "Vui lòng nhập họ tên!" },
          { rule: "minLength", value: 5, errorMessage: "Họ tên ít nhất 5 ký tự!" },
          { rule: "maxLength", value: 50, errorMessage: "Họ tên không vượt quá 50 ký tự!" },
        ])
        .addField("#phone-input", [
          { rule: "required", errorMessage: "Vui lòng nhập số điện thoại!" },
          {
            rule: "customRegexp",
            value: /^(0|\+84)(3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/,
            errorMessage: "Số điện thoại không đúng định dạng!",
          },
        ])
        .onSuccess((event) => {
          const fullName = event.target.fullName.value;
          const phone = event.target.phone.value;
          console.log("Khách hàng:", fullName, phone);
        });
    }

    // ViewerJS cho hình tour
    const tourImage = document.querySelector(".inner-image");
    if (tourImage) new Viewer(tourImage);
  }, []);

  return (
    <div className="cart-page">
      {/* Section 11 - Giỏ hàng */}
      <div className="section-11">
        <div className="container">
          <div className="inner-wrap">
            <div className="inner-head">
              <div className="inner-title">Giỏ Hàng</div>
              <a href="#" className="inner-back">
                Quay lại mua hàng <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>

            {/* Tour item */}
            <div className="inner-tour-list">
              <div className="inner-tour-item">
                <div className="inner-actions">
                  <button className="inner-delete">
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                  <input type="checkbox" className="inner-check" />
                </div>

                <div className="inner-product">
                  <div className="inner-image">
                    <a href="#">
                      <img src="images/banner-15.jpg" alt="Tour" />
                    </a>
                  </div>
                  <div className="inner-content">
                    <div className="inner-title">
                      <a href="#">
                        Tour Châu Âu Đón Noel | 11N10D | Pháp – Thụy Sĩ – Ý
                      </a>
                    </div>
                    <div className="inner-desc">
                      <div>Mã Tour: <b>123456789</b></div>
                      <div>Ngày Khởi Hành: <b>20/10/2024</b></div>
                      <div>Khởi Hành Tại: <b>Hà Nội</b></div>
                    </div>
                  </div>
                </div>

                <div className="inner-quantity">
                  <div className="inner-label">Số lượng hành khách</div>
                  <div className="inner-list">
                    <div className="inner-item">
                      <div className="inner-item-label">Người lớn:</div>
                      <input type="number" defaultValue="1" />
                      <div className="inner-item-price">
                        1 x <span className="text-hl">10.000.000</span>
                      </div>
                    </div>
                    <div className="inner-item">
                      <div className="inner-item-label">Trẻ em:</div>
                      <input type="number" defaultValue="0" />
                      <div className="inner-item-price">
                        0 x <span className="text-hl">7.990.000</span>
                      </div>
                    </div>
                    <div className="inner-item">
                      <div className="inner-item-label">Em bé:</div>
                      <input type="number" defaultValue="0" />
                      <div className="inner-item-price">
                        0 x <span className="text-hl">5.990.000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mã giảm giá */}
            <div className="inner-coupon">
              <form id="coupon-form">
                <input
                  id="coupon-input"
                  name="coupon"
                  type="text"
                  placeholder="Nhập mã giảm giá"
                />
                <button>Dùng Mã</button>
              </form>
            </div>

            {/* Bảng tổng tiền */}
            <div className="inner-price-list">
              <div className="inner-item">
                <div className="inner-label">Tổng tiền:</div>
                <div className="inner-price">15.070.000 đ</div>
              </div>
              <div className="inner-item">
                <div className="inner-label">Giảm:</div>
                <div className="inner-price">-5.070.000 đ</div>
              </div>
              <div className="inner-item">
                <div className="inner-label">Thanh toán:</div>
                <div className="inner-price-hl">17.070.000 đ</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 12 - Đặt tour */}
      <div className="section-12">
        <div className="container">
          <form className="inner-wrap" id="order-form">
            <div className="inner-title-main">Thông tin khách hàng</div>
            <div className="inner-list-group">
              <div className="inner-group">
                <input
                  type="text"
                  placeholder="Họ và tên"
                  id="full-name-input"
                  name="fullName"
                />
              </div>
              <div className="inner-group">
                <input
                  type="text"
                  placeholder="Số điện thoại"
                  id="phone-input"
                  name="phone"
                />
              </div>
              <div className="inner-group inner-two-col">
                <textarea placeholder="Ghi chú"></textarea>
              </div>
            </div>

            <div className="inner-title-main">Phương thức thanh toán</div>
            <div className="inner-list-method">
              <div className="inner-item">
                <input
                  type="radio"
                  name="method"
                  value="money"
                  id="methodMoney"
                  defaultChecked
                />
                <label htmlFor="methodMoney">
                  Tiền mặt khi đi tour
                </label>
              </div>
              <div className="inner-item">
                <input
                  type="radio"
                  name="method"
                  value="momo"
                  id="methodMomo"
                />
                <label htmlFor="methodMomo">Ví MoMo</label>
              </div>
              <div className="inner-item">
                <input
                  type="radio"
                  name="method"
                  value="bank"
                  id="methodBank"
                />
                <label htmlFor="methodBank">
                  Chuyển khoản ngân hàng
                </label>
              </div>
            </div>

            <div className="inner-info-bank">
              <div className="inner-title">Thông tin chuyển khoản</div>
              <div className="inner-text">
                <div>Ngân hàng: Vietcombank</div>
                <div>Tên TK: Lê Văn A</div>
                <div>STK: 0123456789</div>
              </div>
            </div>

            <div className="inner-button">
              <button>ĐẶT Tour</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
