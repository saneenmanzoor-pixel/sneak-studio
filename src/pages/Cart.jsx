import TopBar from "../components/Header/topbar";
import Navbar from "../components/Header/Navbar";
import Footer from "../components/Footer/Footer";
import "./Cart.css";
import { useCart } from "../context/CartContext";


export default function Cart() {
  const { cartItems, removeFromCart } = useCart();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const shipping = cartItems.length > 0 ? 5 : 0;
  const total = subtotal + shipping;

  // ✅ Empty cart UI (no products by default)
  if (cartItems.length === 0) {
    return (
      <>
      <TopBar />
      <Navbar />
      <div className="cart-page">
        <div className="cart-header">
          <h1>Cart</h1>
        </div>

        <div className="cart-card">
          <h2 style={{ textAlign: "center", padding: "40px 0" }}>
            Your cart is empty
          </h2>
        </div>
      </div>
      <Footer />
      </>
    );
  }

  return (
    <>
    <TopBar />
      <Navbar />
    <div className="cart-page">
      <div className="cart-header">
        <h1>Cart</h1>
      </div>

      <div className="cart-card">
        <div className="cart-table-header">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Total</span>
        </div>

        {cartItems.map((item) => (
          <div className="cart-row" key={item.id}>
            <div className="product">
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>
                  Color: {item.color || "—"} | Size: {item.size || "—"}
                </p>
              </div>
            </div>

            <div className="price">${item.price}</div>

            <div className="qty">
              <span>{item.qty}</span>
            </div>

            <div className="row-total">
              ${item.price * item.qty}
              <span
                className="remove"
                onClick={() => removeFromCart(item.id)}
              >
                ×
              </span>
            </div>
          </div>
        ))}

        <div className="cart-footer">
          <div className="shipping">
            <h4>Choose shipping mode:</h4>
            <label>
              <input type="radio" defaultChecked />
              Home Delivery (Under 2–4 days) + $5
            </label>
            <label>
              <input type="radio" />
              Debit Card
            </label>
            <label>
              <input type="radio" />
              UPI Payment
            </label>
          </div>

          <div className="summary">
            <div>
              <span>Subtotal</span>
              <span>${subtotal}.00</span>
            </div>
            <div>
              <span>Shipping</span>
              <span>${shipping}.00</span>
            </div>
            <div className="total">
              <span>Total</span>
              <span>${total}.00</span>
            </div>

            <button className="checkout">
              Checkout <strong>${total}.00</strong>
            </button>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}
