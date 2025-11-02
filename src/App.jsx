import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import TopHeader from "./components/TopHeader";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import BoxContact from "./components/BoxContact";
import Home from "./pages/Home";
import TourList from "./pages/TourList";
import TourDetail from "./pages/TourDetail";
import Cart from "./pages/Cart";
import "aos/dist/aos.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "aos/dist/aos.css";
import AOS from "aos";

export default function App() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <TopHeader />
      <Header />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tours-list" element={<TourList />} />
        <Route path="/tour-detail" element={<TourDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer />
      <BoxContact />
    </>
  );
}
