import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function Header() {
  useEffect(() => {
    const buttonMenuMobile = document.querySelector(".header .inner-button-menu");
    if (buttonMenuMobile) {
      const menu = document.querySelector(".header .inner-menu");
      const overlay = menu.querySelector(".inner-overlay");
      const listButtonSubMenu = menu.querySelectorAll("ul > li > i");

      const openMenu = () => menu.classList.add("active");
      const closeMenu = () => menu.classList.remove("active");

      buttonMenuMobile.addEventListener("click", openMenu);
      overlay.addEventListener("click", closeMenu);
      listButtonSubMenu.forEach((btn) =>
        btn.addEventListener("click", () => btn.closest("li").classList.toggle("active"))
      );

      return () => {
        buttonMenuMobile.removeEventListener("click", openMenu);
        overlay.removeEventListener("click", closeMenu);
      };
    }
  }, []);

  return (
    <header className="header">
      <div className="container">
        <div className="inner-wrap">
          <div className="inner-button-menu">
            <img src="/images/icon-menu.svg" alt="Menu" />
          </div>

          <Link to="/" className="inner-logo">
            <img src="/images/logo.png" alt="Logo" />
          </Link>

          <nav className="inner-menu">
            <ul>
              <li>
                <Link to="/" className="active">Trang Chủ</Link>
              </li>

              <li>
                <Link to="/tours-list">Tour Trong Nước</Link>
                <i className="fa-solid fa-caret-down"></i>
                <ul>
                  <li><a href="#">Tour Miền Bắc</a></li>
                  <li><a href="#">Tour Miền Trung</a></li>
                  <li><a href="#">Tour Miền Nam</a></li>
                  <li><a href="#">Tour Xuyên Việt</a></li>
                </ul>
              </li>

              <li>
                <Link to="/tours-list">Tour Nước Ngoài</Link>
                <i className="fa-solid fa-caret-down"></i>
                <ul>
                  <li><a href="#">Tour Châu Á</a></li>
                  <li><a href="#">Tour Châu Âu</a></li>
                  <li><a href="#">Tour Châu Mỹ</a></li>
                  <li><a href="#">Tour Châu Úc</a></li>
                </ul>
              </li>

              <li><a href="#">Tin Tức</a></li>
              <li><a href="#">Liên Hệ</a></li>
            </ul>
            <div className="inner-overlay"></div>
          </nav>

          <Link to="/cart" className="inner-cart">
            <img src="/images/icon-cart.svg" alt="Cart" className="inner-icon-cart" />
            <span>
              <img src="/images/icon-arrow-red.svg" alt="" className="inner-icon-arrow" />1
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
