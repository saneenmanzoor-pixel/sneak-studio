import "./Header.css";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import logo from "../../assets/images/logo.svg";

import { FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";

const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <img src={logo} alt="logo" className="logo" />
      </div>

      {/* Nav Links */}
      <ul className="nav-links">
        <Link to="/" className="nav link">Home</Link>
        <Link to="/cart" className="nav link">Cart</Link>
        <li className="nav">Store</li>
        <li className="nav">Brands</li>
        <li className="nav">Sale</li>
        <li className="nav">Men</li>
        <li className="nav">Women</li>
        <li className="nav">Kids</li>
        <li className="nav">About</li>
        <li className="nav">Contact</li>
      </ul>

      {/* Right Icons */}
      <div className="nav-actions">

        <FiSearch size={20} className="nav-icon" />
        <Link to="/cart" className="cart-icon">
          <FiShoppingBag size={20} />
          {cartItems.length > 0 && (
            <span className="cart-badge">{cartItems?.length || 0}</span>
          )}
        </Link>

        <FiUser size={20} className="nav-icon" />
      </div>
    </nav>
  );
};

export default Navbar;
