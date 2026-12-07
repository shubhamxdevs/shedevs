import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FiArrowRight,
  FiCamera,
  FiImage,
  FiCalendar,
} from "react-icons/fi";

import CategoryTabs from "../components/CategoryTabs";
import GalleryGrid from "../components/GalleryGrid";
import { getGallery } from "../api";

import "./Gallery.css";

const CATEGORIES = [
  "All",
  "Mehendi",
  "Tattoo",
  "Hair Care",
  "Pedicure",
];

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = searchParams.get("category") || "All";

  const activeCategory =
    CATEGORIES.find(
      (category) =>
        category.toLowerCase() === requestedCategory.toLowerCase()
    ) || "All";

  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadGallery() {
      setLoading(true);
      setError("");

      try {
        const data = await getGallery();

        if (active) {
          setGallery(data);
        }
      } catch {
        if (active) {
          setError("Unable to load gallery. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGallery();

    return () => {
      active = false;
    };
  }, [retry]);

  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams);

    if (category.toLowerCase() === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    setSearchParams(params);
  };

  const filteredGallery =
    activeCategory === "All"
      ? gallery
      : gallery.filter(
          (item) =>
            item.category.toLowerCase() ===
            activeCategory.toLowerCase()
        );

  return (
    <div className="gallery-page">

      {/* Page Header */}

      <div className="page-header">
        <span className="gallery-eyebrow">
          BEAUTY IN EVERY DETAIL
        </span>

        <h1>Our Beauty Gallery</h1>

        <p>
          Explore beautiful creations and find inspiration
          for your next appointment at Rosé Beauty Studio.
        </p>
      </div>

      {/* Gallery Section */}

      <section className="section gallery-section">
        <div className="container">

          <div className="gallery-heading">
            <span className="gallery-eyebrow">
              OUR PORTFOLIO
            </span>

            <h2 className="section-title">
              A Glimpse of Our Artistry
            </h2>

            <p className="section-sub">
              From intricate mehendi designs to elegant
              tattoos, beautiful hairstyles and relaxing
              pedicures.
            </p>
          </div>

          {/* Category Filter */}

          <div className="gallery-category-filter">
            <CategoryTabs
              active={activeCategory}
              onChange={handleCategoryChange}
            />
          </div>

          {/* Gallery Results */}

          {!loading && !error && (
            <div className="gallery-results">
              <p role="status">
                <FiCamera />

                Showing{" "}
                <strong>{filteredGallery.length}</strong>{" "}
                {filteredGallery.length === 1
                  ? "image"
                  : "images"}

                {activeCategory !== "All" && (
                  <> in <strong>{activeCategory}</strong></>
                )}
              </p>

              {activeCategory !== "All" && (
                <button
                  type="button"
                  className="gallery-clear-btn"
                  onClick={() => handleCategoryChange("All")}
                >
                  View All
                </button>
              )}
            </div>
          )}

          {/* Loading State */}

          {loading && (
            <div className="gallery-status" role="status">
              <div className="gallery-spinner" />

              <p>Loading our beautiful creations...</p>
            </div>
          )}

          {/* Error State */}

          {!loading && error && (
            <div className="gallery-status" role="alert">
              <FiImage className="gallery-status-icon" />

              <h3>Something Went Wrong</h3>

              <p>{error}</p>

              <button
                type="button"
                className="gallery-primary-btn"
                onClick={() => setRetry((prev) => prev + 1)}
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}

          {!loading &&
            !error &&
            filteredGallery.length === 0 && (
              <div className="gallery-status">
                <FiImage className="gallery-status-icon" />

                <h3>No Images Found</h3>

                <p>
                  Explore another category to discover
                  more beauty inspiration.
                </p>

                <button
                  type="button"
                  className="gallery-primary-btn"
                  onClick={() => handleCategoryChange("All")}
                >
                  View Full Gallery
                </button>
              </div>
            )}

          {/* Gallery Grid with Lightbox */}

          {!loading &&
            !error &&
            filteredGallery.length > 0 && (
              <>
                <div className="gallery-content">
                  <GalleryGrid items={filteredGallery} />
                </div>

                <p className="gallery-hint">
                  <FiImage />
                  Tap or click any image to view it in full size.
                </p>
              </>
            )}
        </div>
      </section>

      {/* Explore Services */}

      <section className="section section--alt gallery-explore">
        <div className="container">
          <div className="gallery-heading">
            <span className="gallery-eyebrow">
              FIND YOUR INSPIRATION
            </span>

            <h2 className="section-title">
              Explore Our Beauty Categories
            </h2>

            <p className="section-sub">
              Discover the perfect service for your style.
            </p>
          </div>

          <div className="gallery-category-grid">
            {CATEGORIES.filter(
              (category) => category !== "All"
            ).map((category) => {
              const categoryItems = gallery.filter(
                (item) => item.category === category
              );

              const coverImage = categoryItems[0]?.image;

              return (
                <Link
                  key={category}
                  to={`/services?category=${encodeURIComponent(
                    category
                  )}`}
                  className="gallery-category-card"
                >
                  {coverImage && (
                    <img
                      src={coverImage}
                      alt={category}
                      loading="lazy"
                    />
                  )}

                  <div className="gallery-category-info">
                    <h3>{category}</h3>

                    <span>
                      Explore Services <FiArrowRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}

      <section className="section gallery-cta-section">
        <div className="container">
          <div className="gallery-cta">
            <div className="gallery-cta-icon">
              <FiCalendar />
            </div>

            <span className="gallery-eyebrow">
              YOUR BEAUTY JOURNEY STARTS HERE
            </span>

            <h2>Love What You See?</h2>

            <p>
              Let us create something beautiful for you.
              Book your next appointment at home or at
              our beauty studio in Meerut.
            </p>

            <div className="gallery-cta-actions">
              <Link
                to="/booking"
                className="gallery-primary-btn"
              >
                Book Appointment <FiArrowRight />
              </Link>

              <Link
                to="/services"
                className="gallery-outline-btn"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}