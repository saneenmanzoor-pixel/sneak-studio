import "./Header.css";

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <p>Choose another country or region to see content specific to your location and shop online.</p>
      </div>

      <div className="topbar-right">
        <select className="country-select">
          <option>🇮🇳 India</option>
          <option>🇦🇪 UAE</option>
          <option>🇶🇦 Qatar</option>
          <option>🇸🇦 KSA</option>
        </select>

        <button className="signin-btn">Sign In</button>
      </div>
    </div>
  );
};

export default TopBar;
