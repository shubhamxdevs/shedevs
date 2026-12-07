import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiCalendar,
  FiArrowRight,
  FiInstagram,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";

import "./Contact.css";

const CONTACT = {
  phone: "",
  whatsapp: "",
  email: "",
  instagram: "",
  address: "Meerut, Uttar Pradesh, India",
  timings: "Monday – Sunday, 9:00 AM – 6:00 PM",
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState({ ...initialForm });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const whatsappUrl = CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
        "Hello Rosé Beauty Studio! I would like to know more about your beauty services."
      )}`
    : null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (form.name.trim().length < 3) {
      newErrors.name = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!form.subject) {
      newErrors.subject = "Please select a subject.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message = "Please enter at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSuccess(true);
    setForm({ ...initialForm });
    setErrors({});
  };

  return (
    <div className="contact-page">

      {/* Page Header */}

      <div className="page-header">
        <span className="contact-eyebrow">
          WE WOULD LOVE TO HEAR FROM YOU
        </span>

        <h1>Contact Us</h1>

        <p>
          Have a question or need help booking your next
          beauty appointment? We are here for you.
        </p>
      </div>

      {/* Contact Information */}

      <section className="section contact-section">
        <div className="container">

          <div className="contact-heading">
            <span className="contact-eyebrow">
              GET IN TOUCH
            </span>

            <h2 className="section-title">
              Let's Connect
            </h2>

            <p className="section-sub">
              Reach out to Rosé Beauty Studio for bookings,
              service inquiries and personalized assistance.
            </p>
          </div>

          <div className="contact-grid">

            {/* Phone */}

            <article className="info-card">
              <div className="contact-icon">
                <FiPhone />
              </div>

              <h3>Call Us</h3>

              <p>Speak directly with our beauty team.</p>

              {CONTACT.phone ? (
                <a href={`tel:${CONTACT.phone}`}>
                  {CONTACT.phone}
                </a>
              ) : (
                <span>Phone number coming soon</span>
              )}
            </article>

            {/* WhatsApp */}

            <article className="info-card">
              <div className="contact-icon">
                <FaWhatsapp />
              </div>

              <h3>WhatsApp Us</h3>

              <p>Quick assistance and booking inquiries.</p>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start Conversation <FiArrowRight />
                </a>
              ) : (
                <span>WhatsApp coming soon</span>
              )}
            </article>

            {/* Email */}

            <article className="info-card">
              <div className="contact-icon">
                <FiMail />
              </div>

              <h3>Email Us</h3>

              <p>Send us your questions and feedback.</p>

              {CONTACT.email ? (
                <a href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              ) : (
                <span>Email address coming soon</span>
              )}
            </article>

            {/* Location */}

            <article className="info-card">
              <div className="contact-icon">
                <FiMapPin />
              </div>

              <h3>Visit Our Studio</h3>

              <p>Enjoy a relaxing beauty experience.</p>

              <span>{CONTACT.address}</span>
            </article>
          </div>
        </div>
      </section>

      {/* Contact Form and Business Information */}

      <section className="section section--alt contact-main">
        <div className="container">

          <div className="two-col">

            {/* Contact Form */}

            <div className="contact-form-card">
              <span className="contact-eyebrow">
                SEND A MESSAGE
              </span>

              <h2>How Can We Help You?</h2>

              <p className="contact-description">
                Fill out the form below with your questions
                or service requirements.
              </p>

              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
              >

                <div className="contact-form-row">

                  {/* Name */}

                  <div className="form-group">
                    <label htmlFor="contact-name">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className={errors.name ? "input-error" : ""}
                    />

                    {errors.name && (
                      <small className="error-message">
                        {errors.name}
                      </small>
                    )}
                  </div>

                  {/* Phone */}

                  <div className="form-group">
                    <label htmlFor="contact-phone">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      placeholder="Enter mobile number"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) =>
                        handleChange({
                          target: {
                            name: "phone",
                            value: e.target.value.replace(/\D/g, ""),
                          },
                        })
                      }
                      className={errors.phone ? "input-error" : ""}
                    />

                    {errors.phone && (
                      <small className="error-message">
                        {errors.phone}
                      </small>
                    )}
                  </div>
                </div>

                {/* Email */}

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? "input-error" : ""}
                  />

                  {errors.email && (
                    <small className="error-message">
                      {errors.email}
                    </small>
                  )}
                </div>

                {/* Subject */}

                <div className="form-group">
                  <label htmlFor="contact-subject">
                    Subject *
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={errors.subject ? "input-error" : ""}
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">
                      General Inquiry
                    </option>
                    <option value="Booking Inquiry">
                      Booking Inquiry
                    </option>
                    <option value="Mehendi Services">
                      Mehendi Services
                    </option>
                    <option value="Tattoo Services">
                      Tattoo Services
                    </option>
                    <option value="Hair Care Services">
                      Hair Care Services
                    </option>
                    <option value="Pedicure Services">
                      Pedicure Services
                    </option>
                    <option value="Bridal Services">
                      Bridal Services
                    </option>
                    <option value="Feedback">
                      Feedback
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>

                  {errors.subject && (
                    <small className="error-message">
                      {errors.subject}
                    </small>
                  )}
                </div>

                {/* Message */}

                <div className="form-group">
                  <label htmlFor="contact-message">
                    Your Message *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={1000}
                    placeholder="Tell us how we can help you..."
                    value={form.message}
                    onChange={handleChange}
                    className={errors.message ? "input-error" : ""}
                  />

                  <span className="contact-character-count">
                    {form.message.length}/1000
                  </span>

                  {errors.message && (
                    <small className="error-message">
                      {errors.message}
                    </small>
                  )}
                </div>

                {/* Success Message */}

                {success && (
                  <div className="contact-success" role="status">
                    <FiCheckCircle />

                    <span>
                      Your demo message was submitted successfully.
                      No actual message has been sent.
                    </span>
                  </div>
                )}

                {/* Submit Button */}

                <button
                  type="submit"
                  className="contact-primary-btn contact-submit"
                >
                  <FiSend />
                  Send Message
                </button>

                <p className="contact-form-note">
                  Frontend demo only. Messages are not stored or sent.
                </p>
              </form>
            </div>

            {/* Business Information */}

            <aside className="contact-sidebar">

              {/* Opening Hours */}

              <div className="contact-business-card">
                <div className="contact-business-heading">
                  <div className="contact-icon">
                    <FiClock />
                  </div>

                  <div>
                    <h3>Opening Hours</h3>
                    <p>Plan your beauty appointment</p>
                  </div>
                </div>

                <div className="contact-hours">
                  {[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ].map((day) => (
                    <div className="contact-hours-row" key={day}>
                      <span>{day}</span>
                      <strong>9:00 AM – 6:00 PM</strong>
                    </div>
                  ))}
                </div>

                <div className="contact-hours-note">
                  Advance appointments are recommended.
                  Timings are illustrative.
                </div>
              </div>

              {/* Location Information */}

              <div className="contact-business-card">
                <div className="contact-business-heading">
                  <div className="contact-icon">
                    <FiMapPin />
                  </div>

                  <div>
                    <h3>Our Location</h3>
                    <p>Rosé Beauty Studio</p>
                  </div>
                </div>

                <p className="contact-address">
                  {CONTACT.address}
                </p>

                <p className="contact-description">
                  Beauty services available at home and
                  at our salon in Meerut.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Meerut%2C+Uttar+Pradesh%2C+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-outline-btn"
                >
                  <FiMapPin />
                  Explore Meerut
                </a>
              </div>

              {/* Social Media */}

              <div className="contact-business-card">
                <h3>Follow Our Beauty Journey</h3>

                <p className="contact-description">
                  Discover beauty inspiration, latest designs
                  and studio updates.
                </p>

                <div className="contact-social">
                  {CONTACT.instagram ? (
                    <a
                      href={CONTACT.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow us on Instagram"
                    >
                      <FiInstagram />
                    </a>
                  ) : (
                    <span title="Instagram coming soon">
                      <FiInstagram />
                    </span>
                  )}

                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Contact us on WhatsApp"
                    >
                      <FaWhatsapp />
                    </a>
                  ) : (
                    <span title="WhatsApp coming soon">
                      <FaWhatsapp />
                    </span>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Map Section */}

      <section className="section contact-map-section">
        <div className="container">

          <div className="contact-heading">
            <span className="contact-eyebrow">
              FIND US
            </span>

            <h2 className="section-title">
              Our Studio Location
            </h2>

            <p className="section-sub">
              Serving beauty lovers across Meerut.
            </p>
          </div>

          <div className="map-box">
            <iframe
              title="Meerut city location"
              src="https://maps.google.com/maps?q=Meerut%2C%20Uttar%20Pradesh%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="contact-map-note">
            Map shows Meerut city. Exact studio address
            will be updated soon.
          </p>
        </div>
      </section>

      {/* Final CTA */}

      <section className="section contact-cta-section">
        <div className="container">

          <div className="contact-cta">
            <div className="contact-cta-icon">
              <FiCalendar />
            </div>

            <span className="contact-eyebrow">
              YOUR BEAUTY, OUR PASSION
            </span>

            <h2>Ready for Your Beauty Appointment?</h2>

            <p>
              Experience personalized beauty services at home
              or at Rosé Beauty Studio.
            </p>

            <Link
              to="/booking"
              className="contact-primary-btn"
            >
              Book Your Appointment
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}