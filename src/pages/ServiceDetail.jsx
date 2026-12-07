import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaClock,
  FaCheckCircle,
  FaCalendarAlt,
  FaHome,
  FaStore,
  FaShieldAlt,
  FaHeart,
} from "react-icons/fa";

import { getServiceById } from "../api/index";
import "./ServiceDetail.css";

export default function ServiceDetail() {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadService() {
      setLoading(true);
      setError("");
      setService(null);

      try {
        const data = await getServiceById(id);

        if (!cancelled) {
          setService(data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load service. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadService();
    window.scrollTo(0, 0);

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="section service-detail-page">
        <div className="container detail-status">
          <div className="detail-spinner"></div>
          <p role="status">Loading service details...</p>
        </div>
      </section>
    );
  }

  if (error || !service) {
    return (
      <section className="section service-detail-page">
        <div className="container detail-status">
          <h2>{error ? "Something Went Wrong" : "Service Not Found"}</h2>

          <p>
            {error ||
              "The service you are looking for is not available."}
          </p>

          <Link to="/services" className="detail-book-btn">
            <FaArrowLeft /> Explore Services
          </Link>
        </div>
      </section>
    );
  }

  const features = [
    "Personalized beauty experience",
    "Attention to hygiene and cleanliness",
    "Comfortable and relaxing environment",
    "Professional service experience",
  ];

  return (
    <main className="service-detail-page">
      {/* Page Header */}

      <div className="page-header">
        <h1>{service.title}</h1>
        <p>
          Discover your beauty with Rosé Beauty Studio
        </p>
      </div>

      <section className="section">
        <div className="container">

          {/* Back Navigation */}

          <Link
            to={`/services?category=${encodeURIComponent(
              service.category
            )}`}
            className="back-link"
          >
            <FaArrowLeft />
            Back to Services
          </Link>

          <div className="detail">

            {/* Service Image */}

            <div className="detail__img">
              <img
                src={service.image}
                alt={service.title}
              />

              {service.popular && (
                <span className="detail__badge">
                  <FaHeart /> Popular Service
                </span>
              )}
            </div>

            {/* Service Information */}

            <div className="detail__info">
              <span className="detail__category">
                {service.category}
              </span>

              <h2>{service.title}</h2>

              <div className="detail__meta">
                <span>
                  <FaClock />
                  {service.duration}
                </span>

                <span>
                  <FaShieldAlt />
                  Beauty & Care
                </span>
              </div>

              <div className="detail__price">
                <span>Service Price</span>

                <strong>
                  ₹{Number(service.price).toLocaleString("en-IN")}
                </strong>

                <small>Estimated service charges</small>
              </div>

              {/* Description */}

              <div className="detail__description">
                <h3>About This Service</h3>
                <p>{service.description}</p>
              </div>

              {/* Features */}

              <div className="detail__features">
                <h3>Our Service Experience</h3>

                <ul>
                  {features.map((feature) => (
                    <li key={feature}>
                      <FaCheckCircle />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Location */}

              <div className="detail__location">
                <h3>Choose Your Preferred Location</h3>

                <div className="detail__location-grid">
                  <div className="detail__location-card">
                    <FaHome />

                    <div>
                      <h4>At Home</h4>
                      <p>Beauty at your doorstep</p>
                    </div>
                  </div>

                  <div className="detail__location-card">
                    <FaStore />

                    <div>
                      <h4>At Salon</h4>
                      <p>Visit our studio in Meerut</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Button */}

              <Link
                to={`/booking?service=${encodeURIComponent(
                  service.id
                )}`}
                className="detail-book-btn"
              >
                <FaCalendarAlt />
                Book This Service
              </Link>

              <p className="detail__booking-note">
                Choose your preferred date, time and location
                on the booking page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}

      <section className="section section--alt detail-benefits">
        <div className="container">
          <h2 className="section-title">
            Why Choose Rosé Beauty Studio?
          </h2>

          <p className="section-sub">
            Because every woman deserves a beautiful experience.
          </p>

          <div className="detail-benefits-grid">
            <div className="detail-benefit-card">
              <FaHeart />
              <h3>Personalized Care</h3>
              <p>
                Beauty experiences designed around your
                individual preferences.
              </p>
            </div>

            <div className="detail-benefit-card">
              <FaShieldAlt />
              <h3>Hygiene & Care</h3>
              <p>
                A focus on cleanliness, comfort and
                responsible beauty practices.
              </p>
            </div>

            <div className="detail-benefit-card">
              <FaHome />
              <h3>Convenient Services</h3>
              <p>
                Enjoy beauty services at home or visit
                our studio in Meerut.
              </p>
            </div>

            <div className="detail-benefit-card">
              <FaCalendarAlt />
              <h3>Easy Booking</h3>
              <p>
                Select your preferred service, date and
                appointment time online.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}