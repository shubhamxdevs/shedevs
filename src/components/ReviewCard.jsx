import { FaStar, FaRegStar } from "react-icons/fa";
import "./ReviewCard.css";

export default function ReviewCard({ review }) {
  const { name, service, rating = 5, text, avatar } = review;

  return (
    <article className="review-card">
      <div className="review-card__stars" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) =>
          n <= rating ? <FaStar key={n} /> : <FaRegStar key={n} />
        )}
      </div>

      <p className="review-card__text">"{text}"</p>

      <div className="review-card__user">
        {avatar && <img src={avatar} alt={name} loading="lazy" />}
        <div>
          <div className="review-card__name">{name}</div>
          <div className="review-card__service">{service}</div>
        </div>
      </div>
    </article>
  );
}