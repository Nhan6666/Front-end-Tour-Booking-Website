import { useEffect } from "react";
import Swiper from "swiper";
import AOS from "aos";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";


export default function Home() {
  useEffect(() => {
    // Box Address Section 1
    const boxAddressSection1 = document.querySelector(".section-1 .inner-form .inner-address");
    if (boxAddressSection1) {
      const input = boxAddressSection1.querySelector(".inner-input-group .inner-input");

      input.addEventListener("focus", () => boxAddressSection1.classList.add("active"));
      input.addEventListener("blur", () => boxAddressSection1.classList.remove("active"));

      const listItem = boxAddressSection1.querySelectorAll(".inner-suggest-list .inner-item");
      listItem.forEach((item) => {
        item.addEventListener("mousedown", () => {
          const title = item.querySelector(".inner-item-title").innerHTML.trim();
          if (title) input.value = title;
        });
      });
    }

    // Box User Section 1
    const boxUserSection1 = document.querySelector(".section-1 .inner-form .inner-user");
    if (boxUserSection1) {
      const input = boxUserSection1.querySelector(".inner-input-group .inner-input");

      input.addEventListener("focus", () => boxUserSection1.classList.add("active"));

      document.addEventListener("click", (event) => {
        if (!boxUserSection1.contains(event.target)) boxUserSection1.classList.remove("active");
      });

      const updateQuantityInput = () => {
        const listBoxNumber = boxUserSection1.querySelectorAll(".inner-count .inner-number");
        const listNumber = Array.from(listBoxNumber).map((el) => parseInt(el.innerHTML.trim()));
        const value = `NL: ${listNumber[0]}, TE: ${listNumber[1]}, EB: ${listNumber[2]}`;
        input.value = value;
      };

      const listButtonUp = boxUserSection1.querySelectorAll(".inner-count .inner-up");
      listButtonUp.forEach((button) =>
        button.addEventListener("click", () => {
          const boxNumber = button.closest(".inner-count").querySelector(".inner-number");
          boxNumber.innerHTML = parseInt(boxNumber.innerHTML.trim()) + 1;
          updateQuantityInput();
        })
      );

      const listButtonDown = boxUserSection1.querySelectorAll(".inner-count .inner-down");
      listButtonDown.forEach((button) =>
        button.addEventListener("click", () => {
          const boxNumber = button.closest(".inner-count").querySelector(".inner-number");
          const number = parseInt(boxNumber.innerHTML.trim());
          if (number > 0) {
            boxNumber.innerHTML = number - 1;
            updateQuantityInput();
          }
        })
      );
    }

    // Clock Expire
    const clockExpire = document.querySelector("[clock-expire]");
    if (clockExpire) {
      const expireDateTimeString = clockExpire.getAttribute("clock-expire");
      const expireDateTime = new Date(expireDateTimeString);
      const listBoxNumber = clockExpire.querySelectorAll(".inner-number");

      const updateClock = () => {
        const now = new Date();
        const remainingTime = expireDateTime - now;
        if (remainingTime > 0) {
          const days = Math.floor(remainingTime / (24 * 60 * 60 * 1000));
          const hours = Math.floor((remainingTime / (60 * 60 * 1000)) % 24);
          const minutes = Math.floor((remainingTime / (60 * 1000)) % 60);
          const seconds = Math.floor((remainingTime / 1000) % 60);
          listBoxNumber[0].innerHTML = days > 9 ? days : `0${days}`;
          listBoxNumber[1].innerHTML = hours > 9 ? hours : `0${hours}`;
          listBoxNumber[2].innerHTML = minutes > 9 ? minutes : `0${minutes}`;
          listBoxNumber[3].innerHTML = seconds > 9 ? seconds : `0${seconds}`;
        } else clearInterval(intervalClock);
      };

      const intervalClock = setInterval(updateClock, 1000);
    }

    // Swiper Section 2
    const swiperSection2 = document.querySelector(".swiper-section-2");
    if (swiperSection2) {
      new Swiper(".swiper-section-2", {
        modules: [Pagination, Autoplay],
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        breakpoints: {
          992: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        },
      });
    }

    // Swiper Section 3
    const swiperSection3 = document.querySelector(".swiper-section-3");
    if (swiperSection3) {
      const paginationEl = swiperSection3.querySelector(".swiper-pagination");
      new Swiper(swiperSection3, {
        modules: [Pagination, Autoplay],
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        pagination: {
          el: paginationEl,
          clickable: true,
        },
        breakpoints: {
          576: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        },
        observer: true,
        observeParents: true,
      });
    }

    // Khởi tạo AOS
    AOS.init();
  }, []);

  return (
    <div className="page-home">
      {/* Section 1 */}
      <div className="section-1">
        <div className="container">
          <div className="inner-wrap">
            <h1 className="inner-title" data-aos="fade-up" data-aos-duration="800">
              Du lịch Châu Á - Khám phá Mỹ, Úc, Âu
              <br />
              Đi nơi đâu bạn muốn
            </h1>
            <p
              className="inner-desc"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="200"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua
            </p>

            <form
              className="inner-form"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="400"
            >
              <div className="inner-box inner-address">
                <div className="inner-input-group">
                  <img src="/images/icon-address.svg" className="inner-icon" alt="" />
                  <input type="text" className="inner-input" placeholder="Bạn muốn đi đâu?" />
                  <i className="fa-solid fa-chevron-down inner-down"></i>
                </div>
                <div className="inner-suggest">
                  <div className="inner-suggest-title">
                    <i className="fa-solid fa-location-dot"></i> Địa Điểm Hot
                  </div>
                  <div className="inner-suggest-list">
                    {[
                      "Nhật Bản",
                      "Trung Quốc",
                      "Hàn Quốc",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                      "Nhật Bản",
                    ].map((name, i) => (
                      <div className="inner-item" key={i}>
                        <div className="inner-item-image">
                          <img src="/images/product-1.png" alt="" />
                        </div>
                        <div className="inner-item-content">
                          <div className="inner-item-title">{name}</div>
                          <div className="inner-item-desc">50 tours</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="inner-box inner-user">
                <div className="inner-input-group">
                  <img src="/images/icon-user.svg" className="inner-icon" alt="" />
                  <input type="text" className="inner-input" placeholder="Số lượng" />
                  <i className="fa-solid fa-chevron-down inner-down"></i>
                </div>
                <div className="inner-quantity">
                  {[
                    { label: "Người lớn", count: 1 },
                    { label: "Trẻ em", count: 0 },
                    { label: "Em bé", count: 0 },
                  ].map((item, i) => (
                    <div className="inner-item" key={i}>
                      <div className="inner-label">{item.label}</div>
                      <div className="inner-count">
                        <span className="inner-down">-</span>
                        <span className="inner-number">{item.count}</span>
                        <span className="inner-up">+</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="inner-box inner-calendar">
                <div className="inner-input-group">
                  <img src="/images/icon-calendar.svg" className="inner-icon" alt="" />
                  <input type="text" className="inner-input" placeholder="Lịch khởi hành" />
                  <i className="fa-solid fa-chevron-down inner-down"></i>
                </div>
              </div>

              <button className="inner-button">
                <i className="fa-solid fa-magnifying-glass"></i> Tìm Kiếm
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="section-2" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
        <div className="container">
          <div className="inner-wrap">
            <div className="inner-info">
              <div className="inner-title">
                ƯU ĐÃI 2024
                <br />
                TOUR GIỜ CHÓT
              </div>
              <div className="inner-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              </div>
              <div className="inner-clock-title">Kết thúc sau</div>
              <div className="inner-clock-number" clock-expire="2026-01-06T20:00:00">
                {["Ngày", "Giờ", "Phút", "Giây"].map((label, i) => (
                  <div className="inner-item" key={i}>
                    <div className="inner-number">00</div>
                    <div className="inner-label">{label}</div>
                  </div>
                ))}
              </div>
              <div className="inner-discount-title">GIẢM ĐẾN</div>
              <div className="inner-discount-price">
                990.000<span className="inner-unit">đ</span>
              </div>
            </div>
            <div className="inner-list">
              <div className="swiper swiper-section-2">
                <div className="swiper-wrapper">
                  {[...Array(5)].map((_, i) => (
                    <div className="swiper-slide" key={i}>
                      <div className="product-item">
                        <Link to="/tour-detail" className="inner-image">
                          <img src="/images/product-1.png" alt="" />
                        </Link>
                        <div className="inner-discount">
                          <i className="fa-solid fa-bolt"></i> GIẢM -30%
                        </div>
                        <div className="inner-content">
                          <h3 className="inner-title">
                            <Link to="/tour-detail">Hà Nội – Lào Cai – SaPa 4N3Đ</Link>
                          </h3>
                          <div className="inner-prices">
                            <div className="inner-price-old">
                              13.650.000<span className="inner-unit">đ</span>
                            </div>
                            <div className="inner-price-new">
                              13.650.000<span className="inner-unit">đ</span>
                            </div>
                          </div>
                          <div className="inner-desc">
                            <div>Mã Tour: <b>123456789</b></div>
                            <div>Ngày Khởi Hành: <b>22/07/2024</b></div>
                            <div>Thời Gian: <b>10 Ngày 9 Đêm</b></div>
                          </div>
                          <div className="inner-meta">
                            <div className="inner-rating">
                              <div className="inner-stars">
                                {Array(4)
                                  .fill()
                                  .map((_, j) => (
                                    <i key={j} className="fa-solid fa-star"></i>
                                  ))}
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
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 – Khuyến mãi */}
      <section
        className="section-3"
        data-aos="fade-up"
        data-aos-duration="800"
        data-aos-delay="400"
      >
        <div className="container">
          <h2 className="box-title">Khuyến Mại Bùng Nổ - Đánh Tan Nóng Bức</h2>
          <div className="swiper swiper-section-3">
            <div className="swiper-wrapper">
              {["banner-1.png", "banner-2.png", "banner-3.png", "banner-4.png", "banner-5.png"].map(
                (b, i) => (
                  <div className="swiper-slide" key={i}>
                    <div className="inner-image">
                      <a href="#">
                        <img src={`images/${b}`} alt={`Banner ${i + 1}`} />
                      </a>
                    </div>
                  </div>
                )
              )}
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </section>


      {/* Section 4 */}
      <div className="section-4">
        <div className="container">
          <h2 className="box-title" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            Tour Trong Nước
          </h2>
          <div className="inner-wrap" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
            {[...Array(8)].map((_, i) => (
              <div className="product-item" key={i}>
                <Link to="/tour-detail" className="inner-image">
                  <img src="/images/product-1.png" alt="" />
                </Link>
                <div className="inner-discount">
                  <i className="fa-solid fa-bolt"></i> GIẢM -30%
                </div>
                <div className="inner-content">
                  <h3 className="inner-title">
                    <Link to="/tour-detail">Hà Nội – Lào Cai – SaPa 4N3Đ</Link>
                  </h3>
                  <div className="inner-prices">
                    <div className="inner-price-old">
                      13.650.000<span className="inner-unit">đ</span>
                    </div>
                    <div className="inner-price-new">
                      13.650.000<span className="inner-unit">đ</span>
                    </div>
                  </div>
                  <div className="inner-desc">
                    <div>Mã Tour: <b>123456789</b></div>
                    <div>Ngày Khởi Hành: <b>22/07/2024</b></div>
                    <div>Thời Gian: <b>10 Ngày 9 Đêm</b></div>
                  </div>
                  <div className="inner-meta">
                    <div className="inner-rating">
                      <div className="inner-stars">
                        {Array(4)
                          .fill()
                          .map((_, j) => (
                            <i key={j} className="fa-solid fa-star"></i>
                          ))}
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
          <div className="inner-button">
            <Link
              to="/tours-list"
              className="button-outline"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Xem tất cả
            </Link>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="section-5">
        <div className="container">
          <div className="inner-image" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            <a href="#">
              <img src="/images/banner-4.png" alt="" />
            </a>
          </div>
        </div>
      </div>

      {/* Section 6 */}
      <div className="section-4">
        <div className="container">
          <h2 className="box-title" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            Tour Nước Ngoài
          </h2>
          <div className="inner-wrap" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
            {[...Array(8)].map((_, i) => (
              <div className="product-item" key={i}>
                <Link to="/tour-detail" className="inner-image">
                  <img src="/images/product-1.png" alt="" />
                </Link>
                <div className="inner-discount">
                  <i className="fa-solid fa-bolt"></i> GIẢM -30%
                </div>
                <div className="inner-content">
                  <h3 className="inner-title">
                    <Link to="/tour-detail">Hà Nội – Lào Cai – SaPa 4N3Đ</Link>
                  </h3>
                  <div className="inner-prices">
                    <div className="inner-price-old">
                      13.650.000<span className="inner-unit">đ</span>
                    </div>
                    <div className="inner-price-new">
                      13.650.000<span className="inner-unit">đ</span>
                    </div>
                  </div>
                  <div className="inner-desc">
                    <div>Mã Tour: <b>123456789</b></div>
                    <div>Ngày Khởi Hành: <b>22/07/2024</b></div>
                    <div>Thời Gian: <b>10 Ngày 9 Đêm</b></div>
                  </div>
                  <div className="inner-meta">
                    <div className="inner-rating">
                      <div className="inner-stars">
                        {Array(4)
                          .fill()
                          .map((_, j) => (
                            <i key={j} className="fa-solid fa-star"></i>
                          ))}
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
          <div className="inner-button" data-aos="fade-up" data-aos-duration="800">
            <Link
              to="/tours-list"
              className="button-outline"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Xem tất cả
            </Link>
          </div>
        </div>
      </div>

      {/* Section 7 */}
      <div className="section-5">
        <div className="container">
          <div className="inner-image" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            <a href="#">
              <img src="/images/banner-5.png" alt="" />
            </a>
          </div>
        </div>
      </div>

      {/* Section 8 */}
      <div className="section-8">
        <div className="container">
          <h2 className="box-title" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            Tin Tức Mới
          </h2>
          <div className="inner-wrap" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
            {[1, 2, 3, 4, 5].map((num) => (
              <div className={`blog-item-${num === 2 ? "2" : "1"}`} key={num}>
                <a href="#">
                  <div className="inner-image">
                    <img src={`/images/blog-${num}.png`} alt="" />
                  </div>
                  <div className="inner-content">
                    <div className="inner-date">23/05/2024</div>
                    <h3 className="inner-title">
                      {num === 2
                        ? "Top 5 điểm check in độc đáo tại Singapore"
                        : "Homestay “cổ tích” giữa Đà Lạt mộng mơ Lorem ipsum dolor sit amet consectetur adipisicing elit"}
                    </h3>
                    {num === 2 && (
                      <div className="inner-desc">
                        Nếu bạn nghĩ du lịch Singapore rất nhàm chán vì chỉ mãi quanh quẩn trong
                        những khối bê tông vô cảm thì bạn “chắc chưa?”. Tuy đảo quốc Sư Tử không
                        phải là một quốc gia rộng lớn nhưng các địa điểm du lịch tại Singapore
                        chưa từng đánh mất sức hút đối với cộng đồng xê dịch quốc tế.
                      </div>
                    )}
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

}
