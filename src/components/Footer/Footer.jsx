import "./Footer.css";
import { FaLinkedinIn, FaEnvelope, FaGithub, FaBehance } from "react-icons/fa";
import logo from "../../assets/images/logo.svg";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT LOGO + TEXT */}
        <div className="footer-brand">
            <img src={logo} alt="logo" className="logos" />
          <p>Sneakers Forever.</p>

          <div className="footer-socials">
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaEnvelope /></a>
            <a href="#"><FaGithub /></a>
            <a href="#"><FaBehance /></a>
          </div>
        </div>

        {/* RIGHT LINKS */}
        <div className="footer-links">
          <div>
            <a href="#">Home</a>
            <a href="#">Store</a>
            <a href="#">Brands</a>
            <a href="#">New Arrivals</a>
            <a href="#">Sale</a>
          </div>

          <div>
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © 2026 Sneak Studio. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
