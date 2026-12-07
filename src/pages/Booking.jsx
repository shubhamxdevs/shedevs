import { useSearchParams } from "react-router-dom";
import {
  FiCheckCircle,
  FiHeart,
  FiHome,
  FiShield,
  FiClock,
  FiCalendar,
} from "react-icons/fi";

import BookingForm from "../components/BookingForm";
import "./Booking.css";

const BOOKING_IMAGE =
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1000&q=85";

const BENEFITS = [
  {
    icon: <FiHeart />,
    title: "Personalized Beauty",
    description: "Services tailored to your unique style.",
  },
  {
    icon: <FiHome />,
    title: "Home & Salon Services",
    description: "Enjoy beauty services wherever you prefer.",
  },
  {
    icon: <FiShield />,
    title: "Care & Hygiene",
    description: "A comfortable and hygiene-focused experience.",
  },
  {
    icon: <FiClock />,
    title: "Flexible Appointments",
    description: "Choose a convenient date and time.",
  },
];

export default function Booking() {
  const [params] = useSearchParams();
  const serviceId = params.get("service") || "";

  return (
    <main className="booking-page">

      {/* Page Header */}

      <section className="booking-header">
        <span className="booking-eyebrow">
          YOUR MOMENT OF BEAUTY
        </span>

        <h1>
          Make Time for <em>Yourself.</em>
        </h1>

        <p>
          A little self-care goes a long way.
          Reserve your personalized beauty experience today.
        </p>

        <div className="booking-header-line" />
      </section>

      {/* Main Booking Section */}

      <section className="booking-section">
        <div className="booking-container">

          <div className="booking-layout">

            {/* Left Side */}

            <aside className="booking-sidebar">

              <div className="booking-image-card">
                <img
                  src={BOOKING_IMAGE}
                  alt="Luxury beauty salon interior"
                />

                <div className="booking-image-overlay">
                  <span>THE ROSÉ EXPERIENCE</span>

                  <h2>
                    Beauty on
                    <br />
                    your terms.
                  </h2>

                  <p>
                    Relax. Refresh. Rediscover yourself.
                  </p>
                </div>
              </div>

              <div className="booking-benefits">

                <span className="booking-eyebrow">
                  WHY BOOK WITH US
                </span>

                <h2>Designed Around You</h2>

                {BENEFITS.map((benefit) => (
                  <div
                    className="booking-benefit"
                    key={benefit.title}
                  >
                    <div className="booking-benefit-icon">
                      {benefit.icon}
                    </div>

                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </div>
                ))}

              </div>

              <div className="booking-location-note">
                <FiCheckCircle />

                <div>
                  <strong>Serving Meerut</strong>
                  <p>
                    Discover beauty services at home
                    or at our studio.
                  </p>
                </div>
              </div>

            </aside>

            {/* Right Side - Booking Form */}

            <div className="booking-main">

              <div className="booking-form-card">

                <div className="booking-form-header">

                  <div className="booking-calendar-icon">
                    <FiCalendar />
                  </div>

                  <span className="booking-eyebrow">
                    RESERVE YOUR SESSION
                  </span>

                  <h2>Book an Appointment</h2>

                  <p>
                    Fill in your details and choose your
                    preferred beauty service.
                  </p>

                </div>

                <div className="booking-form-divider" />

                <div className="booking-wrap">
                  <BookingForm
                    defaultServiceId={serviceId}
                  />
                </div>

              </div>

              <div className="booking-bottom-note">
                <FiHeart />

                <span>
                  A beautiful experience begins with
                  a little time for yourself.
                </span>
              </div>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}