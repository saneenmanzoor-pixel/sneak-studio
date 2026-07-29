import "./Reviews.css";
import ReviewCard from "./ReviewCard";
import reviews from "../../data/reviews";

const Reviews = () => {
  return (
    <section className="reviews-section">
      <h2>Customer Reviews</h2>

      <div className="reviews-grid">
        {reviews.map((item) => (
          <ReviewCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Reviews;
