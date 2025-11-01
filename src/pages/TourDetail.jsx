import { useEffect } from "react";
import AOS from "aos";
import Viewer from "viewerjs";
import Swiper from "swiper";
import { Navigation, Thumbs, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/pagination";
import "aos/dist/aos.css";
import "viewerjs/dist/viewer.css";
import "../assets/css/style.css";

export default function TourDetail() {
  useEffect(() => {
    // Khởi tạo AOS
    AOS.init();

    // Swiper: thumbnail và gallery chính
    const swiperThumb = new Swiper(".swiper-image-thumb", {
      spaceBetween: 10,
      slidesPerView: 4,
      watchSlidesProgress: true,
    });

    new Swiper(".swiper-image-main", {
      modules: [Navigation, Thumbs],
      spaceBetween: 10,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      thumbs: { swiper: swiperThumb },
    });

    // Viewer cho ảnh chính và lịch trình
    const imageMain = document.querySelector(".inner-image-main");
    if (imageMain) new Viewer(imageMain);

    const schedule = document.querySelector(".box-tour-schedule");
    if (schedule) new Viewer(schedule);

    // Toggle “Xem tất cả”
    const boxTourInfo = document.querySelector(".box-tour-info");
    if (boxTourInfo) {
      const btn = boxTourInfo.querySelector(".inner-read-more button");
      btn.addEventListener("click", () => {
        boxTourInfo.classList.toggle("active");
        btn.innerHTML = boxTourInfo.classList.contains("active")
          ? "Ẩn bớt"
          : "Xem tất cả";
      });
    }

    // Cleanup để tránh memory leak khi rời trang
    return () => {
      document
        .querySelectorAll(".inner-read-more button")
        .forEach((b) => b.replaceWith(b.cloneNode(true)));
    };
  }, []);

  return (
    <div className="section-10">
      <div className="container">
        <div className="inner-wrap">
          {/* LEFT SIDE */}
          <div className="inner-left">
            {/* Box Images */}
            <div className="box-images" data-aos="fade-up">
              <div className="inner-image-main">
                <div className="swiper swiper-image-main">
                  <div className="swiper-wrapper">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div className="swiper-slide" key={n}>
                        <img
                          src={`https://swiperjs.com/demos/images/nature-${n}.jpg`}
                          alt=""
                        />
                      </div>
                    ))}
                  </div>
                  <div className="swiper-button-next"></div>
                  <div className="swiper-button-prev"></div>
                </div>
              </div>

              <div className="inner-image-thumb">
                <div className="swiper swiper-image-thumb">
                  <div className="swiper-wrapper">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div className="swiper-slide" key={n}>
                        <img
                          src={`https://swiperjs.com/demos/images/nature-${n}.jpg`}
                          alt=""
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Box Tour Info */}
            <div className="box-tour-info" data-aos="fade-up" data-aos-delay="200">
              <div className="box-title-2">Thông Tin Tour</div>
              <div className="inner-content">
                <p>
                  Nói về dịch vụ, chắc chắn rồi, với một tiêu chí của một khách
                  sạn 5 sao đẳng cấp, mình tin rằng Indochine Palace đủ để cho
                  bạn đánh giá 6 sao. Từ nhà hàng, cà phê, đến trung tâm thể dục
                  thể thao hiện đại đến Spa, xông hơi… tất tần tật các dịch vụ
                  mà bạn mong muốn đều có ở đây.
                </p>
                <img src="/images/banner-12.jpg" alt="" />
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Doloribus veritatis ipsum sint delectus saepe repellat ab.
                </p>
                <img src="/images/banner-12.jpg" alt="" />
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Doloribus veritatis ipsum sint delectus saepe repellat ab.
                </p>
              </div>
              <div className="inner-read-more">
                <button className="button-outline">Xem tất cả</button>
              </div>
            </div>

            {/* Box Tour Schedule */}
            <div className="box-tour-schedule" data-aos="fade-up" data-aos-delay="300">
              <div className="box-title-2">Lịch Trình Tour</div>
              <div className="inner-list">
                <div className="inner-line"></div>
                {[1, 2].map((day) => (
                  <div className="inner-item" key={day}>
                    <div className="inner-dot"></div>
                    <div className="inner-title">
                      NGÀY {day} | TP.HCM – THỦ ĐÔ HÀ NỘI
                    </div>
                    <div className="inner-content">
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Voluptatibus accusantium, cum dolorum vel voluptates
                        illum porro ea corrupti eos consequatur doloribus.
                      </p>
                      <img src="/images/banner-14.jpg" alt="" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="inner-right" data-aos="fade-left">
            <div className="box-tour-detail">
              <div className="box-title-2">Chuyến Đi Của Bạn</div>
              <div className="inner-product">
                <div className="inner-image">
                  <img src="/images/banner-13.jpg" alt="" />
                </div>
                <div className="inner-content">
                  <div className="inner-title">
                    Hà Nội - Ninh Bình - Hạ Long - Yên Tử - Sapa | 6N5D
                  </div>
                  <div className="inner-rating">
                    <div className="inner-stars">
                      {[1, 2, 3, 4].map((n) => (
                        <i key={n} className="fa-solid fa-star"></i>
                      ))}
                      <i className="fa-regular fa-star"></i>
                    </div>
                    <div className="inner-number">500 lượt đánh giá</div>
                  </div>
                </div>
              </div>

              <div className="inner-meta">
                <div className="inner-item">
                  <i className="fa-solid fa-ticket-simple"></i>
                  <span>Mã Tour:</span> <span className="text-hl">28T00001</span>
                </div>
                <div className="inner-item">
                  <i className="fa-solid fa-calendar-days"></i>
                  <span>Thời Gian:</span>{" "}
                  <span className="text-hl">6 Ngày 5 Đêm</span>
                </div>
                <div className="inner-item">
                  <i className="fa-solid fa-car"></i>
                  <span>Phương Tiện:</span>{" "}
                  <span className="text-hl">Ô tô 45 chỗ</span>
                </div>
                <div className="inner-item">
                  <i className="fa-solid fa-calendar-days"></i>
                  <span>Ngày Khởi Hành:</span>{" "}
                  <span className="text-hl">20/10/2024</span>
                </div>
              </div>

              <div className="inner-group">
                <div className="inner-label">Khởi hành tại:</div>
                <select>
                  <option>Hà Nội</option>
                  <option>Đà Nẵng</option>
                  <option>Nha Trang</option>
                </select>
              </div>

              <div className="inner-group">
                <div className="inner-label">Số lượng hành khách</div>
                <div className="inner-list">
                  {[
                    { label: "Người lớn", qty: 1, price: "10.000.000" },
                    { label: "Trẻ em", qty: 0, price: "7.990.000" },
                    { label: "Em bé", qty: 0, price: "5.990.000" },
                  ].map((p, i) => (
                    <div className="inner-item" key={i}>
                      <div className="inner-item-label">{p.label}:</div>
                      <input type="number" defaultValue={p.qty} />
                      <div className="inner-item-price">
                        {p.qty} x <span className="text-hl">{p.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="inner-total">
                <div className="inner-label">Tổng cộng:</div>
                <div className="inner-price">10.000.000 đ</div>
              </div>

              <button className="inner-button">Thêm vào giỏ hàng</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
