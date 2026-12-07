import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  FaSearch,
  FaCalendarAlt,
  FaHeart,
  FaHome,
  FaStore,
  FaSpa,
} from "react-icons/fa";

import CategoryTabs from "../components/CategoryTabs";
import ServiceCard from "../components/ServiceCard";
import { getServices } from "../api/index";

import "./Services.css";

const categories = [
  "All",
  "Mehendi",
  "Tattoo",
  "Hair Care",
  "Pedicure",
];

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = searchParams.get("category") || "All";

  const activeCategory =
    categories.find(
      (category) =>
        category.toLowerCase() === requestedCategory.toLowerCase()
    ) || "All";

  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadServices() {
      try {
        const data = await getServices();

        if (!cancelled) {
          setServices(data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load services. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams);

    if (category === "All" || category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    setSearchParams(params);
  };

  const filteredServices = services
    .filter((service) => {
      const matchesCategory =
        activeCategory === "All" ||
        service.category.toLowerCase() ===
          activeCategory.toLowerCase();

      const query = search.trim().toLowerCase();

      const matchesSearch =
        service.title.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") {
        return Number(a.price) - Number(b.price);
      }

      if (sortBy === "price-high") {
        return Number(b.price) - Number(a.price);
      }

      if (sortBy === "popular") {
        return Number(b.popular) - Number(a.popular);
      }

      if (sortBy === "name") {
        return a.title.localeCompare(b.title);
      }

      return 0;
    });

  const resetFilters = () => {
    setSearch("");
    setSortBy("default");
    handleCategoryChange("All");
  };

  return (
    <div className="services-page">

      {/* Page Header */}

      <div className="page-header">
        <span className="services-eyebrow">
          BEAUTY • CARE • CONFIDENCE
        </span>

        <h1>Our Beauty Services</h1>

        <p>
          Discover personalized beauty experiences crafted
          especially for you.
        </p>
      </div>

      {/* Services Section */}

      <section className="section services-section">
        <div className="container">

          <div className="services-heading">
            <span className="services-eyebrow">
              EXPLORE OUR COLLECTION
            </span>

            <h2 className="section-title">
              Find Your Perfect Service
            </h2>

            <p className="section-sub">
              From beautiful mehendi designs to relaxing
              pedicures, discover your next beauty experience.
            </p>
          </div>

          {/* Category Filter */}

          <div className="services-category-filter">
            <CategoryTabs
              active={activeCategory}
              onChange={handleCategoryChange}
            />
          </div>

          {/* Search and Sorting */}

          <div className="services-toolbar">
            <div className="services-search">
              <FaSearch aria-hidden="true" />

              <input
                type="search"
                placeholder="Search beauty services..."
                aria-label="Search beauty services"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="services-sort">
              <label htmlFor="service-sort">Sort by:</label>

              <select
                id="service-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Recommended</option>
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Results Count */}

          {!loading && !error && (
            <div className="services-results">
              <p role="status">
                Showing <strong>{filteredServices.length}</strong>{" "}
                {filteredServices.length === 1
                  ? "service"
                  : "services"}

                {activeCategory !== "All" && (
                  <> in <strong>{activeCategory}</strong></>
                )}
              </p>

              {(search ||
                activeCategory !== "All" ||
                sortBy !== "default") && (
                <button
                  type="button"
                  className="services-clear-btn"
                  onClick={resetFilters}
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* Loading State */}

          {loading && (
            <div className="services-status" role="status">
              <div className="services-spinner" />
              <p>Loading our beauty services...</p>
            </div>
          )}

          {/* Error State */}

          {!loading && error && (
            <div className="services-status" role="alert">
              <FaSpa className="services-status-icon" />

              <h3>Something Went Wrong</h3>

              <p>{error}</p>

              <button
                type="button"
                className="services-primary-btn"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}

          {!loading &&
            !error &&
            filteredServices.length === 0 && (
              <div className="services-status">
                <FaSearch className="services-status-icon" />

                <h3>No Services Found</h3>

                <p>
                  Try a different search or explore another
                  beauty category.
                </p>

                <button
                  type="button"
                  className="services-primary-btn"
                  onClick={resetFilters}
                >
                  View All Services
                </button>
              </div>
            )}

          {/* Services Grid */}

          {!loading &&
            !error &&
            filteredServices.length > 0 && (
              <div className="services-grid">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                  />
                ))}
              </div>
            )}
        </div>
      </section>

      {/* Service Location Section */}

      <section className="section section--alt services-location">
        <div className="container">
          <div className="services-heading">
            <span className="services-eyebrow">
              YOUR BEAUTY, YOUR CHOICE
            </span>

            <h2 className="section-title">
              Beauty Wherever You Are
            </h2>

            <p className="section-sub">
              Choose the experience that suits your lifestyle.
            </p>
          </div>

          <div className="services-location-grid">
            <article className="services-location-card">
              <div className="services-location-icon">
                <FaHome />
              </div>

              <h3>Beauty At Home</h3>

              <p>
                Enjoy personalized beauty services in the
                comfort and privacy of your own home.
              </p>

              <Link
                to="/booking"
                className="services-outline-btn"
              >
                Book Home Service
              </Link>
            </article>

            <article className="services-location-card">
              <div className="services-location-icon">
                <FaStore />
              </div>

              <h3>Visit Our Studio</h3>

              <p>
                Experience a relaxing beauty session at
                Rosé Beauty Studio in Meerut.
              </p>

              <Link
                to="/booking"
                className="services-outline-btn"
              >
                Book Salon Service
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}

      <section className="section services-cta-section">
        <div className="container">
          <div className="services-cta">
            <FaHeart className="services-cta-icon" />

            <span className="services-eyebrow">
              MAKE TIME FOR YOURSELF
            </span>

            <h2>Ready to Feel Beautiful?</h2>

            <p>
              Treat yourself to a little luxury.
              Your next beauty experience is just a booking away.
            </p>

            <Link
              to="/booking"
              className="services-primary-btn"
            >
              <FaCalendarAlt />
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}