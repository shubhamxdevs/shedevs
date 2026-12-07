import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiHome,
  FiAward,
} from "react-icons/fi";

import "./About.css";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80";

const VALUES = [
  {
    icon: <FiHeart />,
    title: "Beauty with Care",
    text: "We are committed to thoughtful beauty services with attention to comfort, hygiene and individual preferences.",
  },
  {
    icon: <FiHome />,
    title: "Beauty at Your Convenience",
    text: "Choose personalized beauty services at your home or visit our studio, according to your convenience.",
  },
  {
    icon: <FiAward />,
    title: "Passion for Quality",
    text: "As a growing beauty startup, we are passionate about creativity, continuous improvement and customer satisfaction.",
  },
];

const STATS = [
  {
    value: "4",
    label: "Beauty Categories",
  },
  {
    value: "2",
    label: "Service Options",
  },
  {
    value: "1",
    label: "Shared Vision",
  },
  {
    value: "You",
    label: "Our Priority",
  },
];

export default function About() {
  return (
    <div className="about-page">

      {/* Page Header */}

      <div className="page-header">

        <span className="about-eyebrow">
          A NEW BEGINNING
        </span>

        <h1>Our Story</h1>

        <p>
          A fresh approach to beauty, care and confidence.
        </p>

      </div>

      {/* About Studio */}

      <section className="section">
        <div className="container">

          <div className="two-col">

            <div className="about-image-wrapper">

              <img
                src={ABOUT_IMAGE}
                alt="Modern beauty salon interior"
                className="about-image"
                loading="lazy"
              />

            </div>

            <div className="about-content">

              <span className="about-eyebrow">
                THE BEGINNING OF ROSÉ
              </span>

              <h2 className="section-title">
                A New Journey in Beauty
              </h2>

              <p>
                Rosé Beauty Studio is an emerging
                women-focused beauty startup based in
                Meerut, Uttar Pradesh. We are beginning
                our journey with a simple vision — to
                make personalized beauty services more
                accessible, comfortable and convenient.
              </p>

              <p>
                Our passion for beauty and creativity
                inspired us to build a platform where
                women can discover and book Mehendi,
                Tattoo, Hair Care and Pedicure services
                according to their individual preferences.
              </p>

              <p>
                We believe that beauty is not just about
                appearance. It is about confidence,
                self-expression and feeling comfortable
                in your own skin.
              </p>

              <p>
                As a growing startup, we are committed
                to learning, improving and building
                meaningful relationships with our
                customers. Every appointment is an
                opportunity for us to earn your trust
                and create a positive experience.
              </p>

              <Link
                to="/booking"
                className="btn btn-primary"
              >
                Be Part of Our Journey
                <FiArrowRight />
              </Link>

            </div>

          </div>

          {/* Startup Highlights */}

          <div className="stats">

            {STATS.map((stat) => (
              <div
                className="stat"
                key={stat.label}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Our Core Values */}

      <section className="section section--alt">

        <div className="container">

          <span className="about-eyebrow about-center">
            WHAT WE STAND FOR
          </span>

          <h2 className="section-title">
            Built on Passion & Purpose
          </h2>

          <p className="section-sub">
            The values guiding our journey as a beauty
            startup.
          </p>

          <div className="contact-grid">

            {VALUES.map((value) => (
              <div
                className="info-card"
                key={value.title}
              >

                <div className="about-value-icon">
                  {value.icon}
                </div>

                <div className="about-value-content">
                  <h4>{value.title}</h4>
                  <p>{value.text}</p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Our Mission */}

      <section className="section about-mission-section">

        <div className="container">

          <div className="about-mission">

            <div className="about-mission-icon">
              <FiHeart />
            </div>

            <span className="about-eyebrow">
              OUR MISSION
            </span>

            <h2>
              Making Beauty More Accessible
            </h2>

            <p>
              Our mission is to simplify the way women
              discover and book beauty services by
              bringing creativity, convenience and
              personalized care together on one platform.
            </p>

            <p>
              We aim to create a welcoming beauty
              experience where every woman feels valued,
              comfortable and confident.
            </p>

            <Link
              to="/services"
              className="btn btn-outline"
            >
              Discover Our Services
              <FiArrowRight />
            </Link>

          </div>

        </div>

      </section>

      {/* Our Vision */}

      <section className="section section--alt">

        <div className="container">

          <div className="about-mission">

            <div className="about-mission-icon">
              <FiAward />
            </div>

            <span className="about-eyebrow">
              OUR VISION
            </span>

            <h2>
              Small Beginnings, Beautiful Possibilities
            </h2>

            <p>
              Our vision is to grow Rosé Beauty Studio
              into a trusted beauty service brand that
              combines creativity, technology and
              customer-focused experiences.
            </p>

            <p>
              Starting in Meerut, we aspire to expand
              our reach, introduce more beauty services
              and create opportunities for talented
              beauty professionals as we grow.
            </p>

          </div>

        </div>

      </section>

      {/* Startup Journey CTA */}

      <section className="about-cta-section">

        <div className="container">

          <div className="about-cta">

            <span className="about-eyebrow">
              EVERY BEAUTIFUL JOURNEY STARTS SOMEWHERE
            </span>

            <h2>
              Grow With Us, Glow With Us.
            </h2>

            <p>
              We are just getting started, and we would
              love to have you as part of our journey.
              Discover a fresh and personalized approach
              to beauty with Rosé Beauty Studio.
            </p>

            <div className="about-cta-actions">

              <Link
                to="/booking"
                className="btn btn-primary"
              >
                Book Your Experience
                <FiArrowRight />
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline"
              >
                Get in Touch
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}