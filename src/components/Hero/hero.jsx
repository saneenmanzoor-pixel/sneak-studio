import "./Hero.css";
import sneaker from "../../assets/images/sneaker.png"; // add your sneaker image
import bg from "../../assets/images/bg.jpg"; // add your sneaker image

const Hero = () => {
  return (
    <section className="hero">
      {/* Background Waves */}
      <img src={bg} alt="Background" className="hero-bg" />

      {/* FORCE TEXT */}
      <h1 className="hero-force-text">FORCE</h1>

      {/* Sneaker Image */}
      <img src={sneaker} alt="Sneaker" className="hero-sneaker" />

      {/* Hero Content */}
      <div className="hero-content">
        <h2>Step Into Style. <br /> Premium Sneakers for Every Move.</h2>

        <button className="hero-btn">Shop Now</button>
      </div>
    </section>
  );
};

export default Hero;
