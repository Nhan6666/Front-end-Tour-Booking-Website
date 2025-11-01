import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="top-header">
      <div className="container">
        <div className="inner-wrap">
          <div className="inner-item">
            <i className="fa-solid fa-phone"></i> 0123.456.789
          </div>
          <div className="inner-item">
            <i className="fa-solid fa-envelope"></i> contact@28travel.com
          </div>
          <div className="inner-item">
            <i className="fa-solid fa-building"></i> Số 123, đường ABC, thành phố XYZ
          </div>
        </div>
      </div>
    </div>
  );
}
