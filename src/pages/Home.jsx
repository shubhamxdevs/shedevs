import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import { FiArrowRight } from "react-icons/fi";

import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import GalleryGrid from "../components/GalleryGrid";
import ReviewCard from "../components/ReviewCard";
import { getServices, getGallery, getReviews } from "../api";

const CATEGORIES = ["Mehendi", "Tattoo", "Hair Care", "Pedicure"];

export default function Home() {
  const [services, setServices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([getServices(), getGallery(), getReviews()])
      .then(([s, g, r]) => {
        if (!active) return;
        setServices(s);
        setGallery(g);
        setReviews(r);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const categoryImage = (cat) =>
    services.find((s) => s.category === cat)?.image || "";

  const popular = services.filter((s) => s.popular).slice(0, 3);
  const popularList = popular.length ? popular : services.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-sub">
            Choose a category and book at home or at our salon
          </p>

          <div className="category-grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/services?category=${encodeURIComponent(cat)}`}
                className="category-card"
              >
                {categoryImage(cat) && <img src={categoryImage(cat)} alt={cat} />}
                <h3>{cat}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular services */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Popular Services</h2>
          <p className="section-sub">Most loved by our clients</p>

          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <div className="services-grid">
              {popularList.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}

          <div className="center">
            <Link to="/services" className="btn btn-outline">
              View All Services <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Work</h2>
          <p className="section-sub">A glimpse of our latest creations</p>

          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <GalleryGrid items={gallery.slice(0, 8)} />
          )}

          <div className="center">
            <Link to="/gallery" className="btn btn-outline">
              View Full Gallery <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Happy Clients</h2>
          <p className="section-sub">What our customers say about us</p>

          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <div className="reviews-grid">
              {reviews.slice(0, 3).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Look Beautiful?</h2>
          <p>Book your appointment today. We come to your home or welcome you at our salon.</p>
          <Link to="/booking" className="btn btn-primary">
            Book Now <FiArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}