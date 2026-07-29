import "./WhyChooseUs.css";
import { FiTruck, FiLock, FiRefreshCw, FiCreditCard } from "react-icons/fi";

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <h2>Why Choose Us</h2>

      <div className="why-grid">
        {/* Card 1 */}
        <div className="why-card">
          <div className="why-icon blue">
            <FiTruck />
          </div>
          <p>Free Shipping</p>
        </div>

        {/* Card 2 */}
        <div className="why-card">
          <div className="why-icon green">
            <FiLock />
          </div>
          <p>Secure Payment</p>
        </div>

        {/* Card 3 */}
        <div className="why-card">
          <div className="why-icon orange">
            <FiRefreshCw />
          </div>
          <p>Easy Returns</p>
        </div>

        {/* Card 4 */}
        <div className="why-card">
          <div className="why-icon purple">
            <FiCreditCard />
          </div>
          <p>Flexible Payment</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
