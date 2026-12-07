import { Link } from "react-router-dom";
import { FiClock } from "react-icons/fi";
import "./ServiceCard.css";

export default function ServiceCard({ service }) {
  const { id, title, category, price, duration, image } = service;

  return (
    <article className="service-card">
      <Link to={`/services/${id}`} className="service-card__img">
        <img src={image} alt={title} loading="lazy" />
      </Link>

      <div className="service-card__body">
        <span className="service-card__cat">{category}</span>
        <h3 className="service-card__title">{title}</h3>

        <div className="service-card__meta">
          <span className="service-card__duration">
            <FiClock /> {duration}
          </span>
          <span className="service-card__price">₹{price}</span>
        </div>

        <div className="service-card__actions">
          <Link to={`/services/${id}`} className="btn btn-outline">
            Details
          </Link>
          <Link to={`/booking?service=${id}`} className="btn btn-primary">
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}