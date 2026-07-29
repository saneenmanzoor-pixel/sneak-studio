import "./Reviews.css";
import { FaStar } from "react-icons/fa";

const ReviewCard = ({ name, time, image, rating, review }) => {
  return (
    <div className="review-card">
      {/* Header */}
      <div className="review-header">
        <img src={image} alt={name} />
        <div>
          <h4>{name}</h4>
          <span>{time}</span>
        </div>
      </div>

      {/* Stars */}
      <div className="review-stars">
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      {/* Review Text */}
      <p className="review-text">“{review}”</p>
    </div>
  );
};

export default ReviewCard;
