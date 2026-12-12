export default function Stars({ rating, reviews }) {
  return (
    <div className="stars">
      <span className="stars-badge">
        {rating} ★
      </span>
      {reviews != null && <span className="stars-count">({reviews.toLocaleString("en-IN")})</span>}
    </div>
  );
}
