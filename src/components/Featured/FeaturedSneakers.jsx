import "./Featured.css";
import SneakerCard from "./SneakerCard";
import sneakers from "../../data/sneakers";

const FeaturedSneakers = () => {
  return (
    <section className="featured-section">
      <div className="featured-header">
        <h2>Featured Sneakers</h2>
        <button className="view-all-btn">View all</button>
      </div>

      <div className="featured-grid">
        {sneakers.map((item) => (
          <SneakerCard key={item.id} sneaker={item} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedSneakers;
