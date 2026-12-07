import { Link } from "react-router-dom";
import { FaStar, FaHome, FaSpa } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import "./Hero.css";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay" />

      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-tag">
            <FaSpa /> Beauty Services in Meerut
          </span>

          <h1 className="hero-title">
            Beauty That Comes <span>To You</span>
          </h1>

          <p className="hero-text">
            Mehendi, Tattoo, Hair Care and Pedicure by skilled artists. Book at
            our salon or enjoy the service at the comfort of your home.
          </p>

          <div className="hero-actions">
            <Link to="/booking" className="btn btn-primary">
              Book Now <FiArrowRight />
            </Link>
            <Link to="/services" className="btn btn-outline">
              Explore Services
            </Link>
          </div>

          <div className="hero-badges">
            <div className="hero-badge">
              <FaStar />
              <span>4.9 Rated</span>
            </div>
            <div className="hero-badge">
              <FaHome />
              <span>Home Service</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img src={HERO_IMAGE} alt="Beautiful bridal mehendi and beauty care" />
        </div>
      </div>
    </section>
  );
}