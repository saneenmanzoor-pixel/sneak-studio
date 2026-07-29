import "./Brands.css";
import brands from "../../data/brands";

const Brands = () => {
  return (
    <section className="brands-section">
      <div className="brands-header">
        <h2>Brands</h2>
        <button className="view-all-btn">View all</button>
      </div>

      <div className="brands-grid">
        {brands.map((brand) => (
          <div key={brand.id} className="brand-card">
            <img src={brand.logo} alt={brand.name} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brands;
