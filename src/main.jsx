import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./assets/css/style.css";
import "swiper/css";
import "swiper/css/pagination";
import "aos/dist/aos.css";
import "@fortawesome/fontawesome-free/css/all.min.css";



ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
