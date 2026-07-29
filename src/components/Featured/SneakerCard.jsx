import "./Featured.css";
import { useCart } from "../../context/CartContext";

const SneakerCard = ({ sneaker }) => {
  const { addToCart } = useCart();
  return (
    <div className="sneaker-card">
      <div
        className="sneaker-bg-circle"
        style={{ backgroundColor: sneaker.bg }}
      ></div>

      <img src={sneaker.image} alt={sneaker.name} className="sneaker-img" />

      <div className="sneaker-info">
        <p className="sneaker-category">{sneaker.category}</p>
        <h3>{sneaker.name}</h3>
        <p className="sneaker-colors">{sneaker.colors}</p>

        <div className="sneaker-bottom">
          <span className="sneaker-price">${sneaker.price}</span>
          <button onClick={() => addToCart(sneaker)} className="buy-btn">
        Buy Now
      </button>

          

        </div>
      </div>
    </div>
  );
};

export default SneakerCard;
