import "./Newsletter.css";

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <h2>Newsletter SignUp</h2>
        <p>
          Be the first to hear about new products, as well as exclusive offers.
        </p>

        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Your email address"
          />
          <button>Sign Up</button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
