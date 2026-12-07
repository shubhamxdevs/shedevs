import { useEffect, useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiPhone,
  FiHome,
  FiMapPin,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

import { getServices, createBooking } from "../api";
import "./BookingForm.css";

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
];

function getToday() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function BookingForm({
  defaultServiceId = "",
}) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    serviceId: defaultServiceId,
    date: "",
    time: "",
    name: "",
    phone: "",
    location: "home",
    address: "",
    notes: "",
  });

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
          setErrors({
            general: "Unable to load services. Please refresh.",
          });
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

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceId: defaultServiceId,
    }));
  }, [defaultServiceId]);

  const selectedService = services.find(
    (service) =>
      String(service.id) === String(form.serviceId)
  );

  function updateField(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!selectedService) {
      newErrors.serviceId = "Please select a service.";
    }

    if (!form.date) {
      newErrors.date = "Please select a date.";
    } else if (form.date < getToday()) {
      newErrors.date = "Please select a valid future date.";
    }

    if (!TIME_SLOTS.includes(form.time)) {
      newErrors.time = "Please select a time slot.";
    }

    if (form.name.trim().length < 3) {
      newErrors.name = "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (
      form.location === "home" &&
      form.address.trim().length < 10
    ) {
      newErrors.address = "Please enter your complete address.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);

    try {
      const response = await createBooking({
        ...form,
        name: form.name.trim(),
        address:
          form.location === "home"
            ? form.address.trim()
            : "",
        serviceName: selectedService.title,
        price: selectedService.price,
      });

      if (response?.success === false) {
        throw new Error("Booking failed");
      }

      setBookingId(
        response?.bookingId ||
        response?.booking?.id ||
        ""
      );

      setSuccess(true);
    } catch {
      setErrors((prev) => ({
        ...prev,
        general: "Something went wrong. Please try again.",
      }));
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSuccess(false);
    setBookingId("");
    setErrors({});

    setForm({
      serviceId: defaultServiceId,
      date: "",
      time: "",
      name: "",
      phone: "",
      location: "home",
      address: "",
      notes: "",
    });
  }

  if (loading) {
    return (
      <div className="bf-loading">
        <div className="bf-spinner" />
        <p>Loading beauty services...</p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="bf-success">
        <div className="bf-success-icon">
          <FiCheckCircle />
        </div>

        <h2>Booking Request Created!</h2>

        <p>
          Thank you, {form.name}. Your demo appointment
          request has been created successfully.
        </p>

        {bookingId && (
          <div className="bf-booking-id">
            Booking ID: <strong>{bookingId}</strong>
          </div>
        )}

        <p className="bf-note">
          This is a demo booking. No appointment has
          been sent to the studio.
        </p>

        <button
          type="button"
          className="bf-submit"
          onClick={resetForm}
        >
          Book Another Appointment
          <FiArrowRight />
        </button>
      </div>
    );
  }

  return (
    <form
      className="bf-form"
      onSubmit={handleSubmit}
      noValidate
    >
      {/* SERVICE SELECTION */}

      <div className="bf-section">
        <div className="bf-section-heading">
          <span className="bf-step">01</span>
          <div>
            <h3>Select Your Service</h3>
            <p>Choose your preferred beauty treatment.</p>
          </div>
        </div>

        <div className="bf-field">
          <label htmlFor="bf-service">
            Select Service <span>*</span>
          </label>

          <select
            id="bf-service"
            value={form.serviceId}
            onChange={(e) =>
              updateField("serviceId", e.target.value)
            }
            className={errors.serviceId ? "bf-invalid" : ""}
          >
            <option value="">Choose a service</option>

            {services.map((service) => (
              <option
                key={service.id}
                value={service.id}
              >
                {service.category} - {service.title}
                {" "} (₹{service.price})
              </option>
            ))}
          </select>

          {errors.serviceId && (
            <small className="bf-error">
              {errors.serviceId}
            </small>
          )}
        </div>
      </div>

      {/* DATE AND TIME */}

      <div className="bf-section">
        <div className="bf-section-heading">
          <span className="bf-step">02</span>

          <div>
            <h3>Date & Time</h3>
            <p>Find a convenient time for yourself.</p>
          </div>
        </div>

        <div className="bf-field">
          <label htmlFor="bf-date">
            <FiCalendar />
            Preferred Date <span>*</span>
          </label>

          <input
            id="bf-date"
            type="date"
            min={getToday()}
            value={form.date}
            onChange={(e) =>
              updateField("date", e.target.value)
            }
            className={errors.date ? "bf-invalid" : ""}
          />

          {errors.date && (
            <small className="bf-error">
              {errors.date}
            </small>
          )}
        </div>

        {/* TIME SLOT BUTTONS */}

        <div className="bf-field">
          <div className="bf-label">
            <FiClock />
            Preferred Time <span>*</span>
          </div>

          <p className="bf-field-hint">
            Select your preferred appointment time.
          </p>

          <div
            className="bf-time-slots"
            role="group"
            aria-label="Preferred appointment time"
          >
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                className={`bf-time-slot ${
                  form.time === slot ? "bf-selected" : ""
                }`}
                aria-pressed={form.time === slot}
                onClick={() => updateField("time", slot)}
              >
                <FiClock />
                <span>{slot}</span>
              </button>
            ))}
          </div>

          {form.time && (
            <div className="bf-selected-time">
              <FiCheckCircle />
              Selected time: {form.time}
            </div>
          )}

          {errors.time && (
            <small className="bf-error">
              {errors.time}
            </small>
          )}
        </div>
      </div>

      {/* PERSONAL DETAILS */}

      <div className="bf-section">
        <div className="bf-section-heading">
          <span className="bf-step">03</span>

          <div>
            <h3>Personal Details</h3>
            <p>Tell us a little about yourself.</p>
          </div>
        </div>

        <div className="bf-form-row">
          <div className="bf-field">
            <label htmlFor="bf-name">
              <FiUser />
              Your Name <span>*</span>
            </label>

            <input
              id="bf-name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              value={form.name}
              onChange={(e) =>
                updateField("name", e.target.value)
              }
              className={errors.name ? "bf-invalid" : ""}
            />

            {errors.name && (
              <small className="bf-error">
                {errors.name}
              </small>
            )}
          </div>

          <div className="bf-field">
            <label htmlFor="bf-phone">
              <FiPhone />
              Phone Number <span>*</span>
            </label>

            <input
              id="bf-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              maxLength={10}
              value={form.phone}
              onChange={(e) =>
                updateField(
                  "phone",
                  e.target.value.replace(/\D/g, "")
                )
              }
              className={errors.phone ? "bf-invalid" : ""}
            />

            {errors.phone && (
              <small className="bf-error">
                {errors.phone}
              </small>
            )}
          </div>
        </div>
      </div>

      {/* SERVICE LOCATION */}

      <div className="bf-section">
        <div className="bf-section-heading">
          <span className="bf-step">04</span>

          <div>
            <h3>Service Location</h3>
            <p>Choose where you would like your service.</p>
          </div>
        </div>

        <div
          className="bf-location-options"
          role="group"
          aria-label="Service location"
        >
          <button
            type="button"
            className={`bf-location-card ${
              form.location === "home"
                ? "bf-location-active"
                : ""
            }`}
            aria-pressed={form.location === "home"}
            onClick={() =>
              updateField("location", "home")
            }
          >
            <div className="bf-location-icon">
              <FiHome />
            </div>

            <strong>At Home</strong>
            <span>Beauty at your doorstep</span>

            <div className="bf-location-radio" />
          </button>

          <button
            type="button"
            className={`bf-location-card ${
              form.location === "salon"
                ? "bf-location-active"
                : ""
            }`}
            aria-pressed={form.location === "salon"}
            onClick={() =>
              updateField("location", "salon")
            }
          >
            <div className="bf-location-icon">
              <FiMapPin />
            </div>

            <strong>At Salon</strong>
            <span>Visit our beauty studio</span>

            <div className="bf-location-radio" />
          </button>
        </div>

        {form.location === "home" && (
          <div className="bf-field bf-address">
            <label htmlFor="bf-address">
              Home Address <span>*</span>
            </label>

            <textarea
              id="bf-address"
              placeholder="House no, street, area, landmark"
              autoComplete="street-address"
              rows={3}
              value={form.address}
              onChange={(e) =>
                updateField("address", e.target.value)
              }
              className={
                errors.address ? "bf-invalid" : ""
              }
            />

            {errors.address && (
              <small className="bf-error">
                {errors.address}
              </small>
            )}
          </div>
        )}

        <div className="bf-field bf-notes">
          <label htmlFor="bf-notes">
            Additional Notes
            <small>Optional</small>
          </label>

          <textarea
            id="bf-notes"
            placeholder="Any special requests or requirements?"
            rows={3}
            maxLength={500}
            value={form.notes}
            onChange={(e) =>
              updateField("notes", e.target.value)
            }
          />
        </div>
      </div>

      {/* BOOKING SUMMARY */}

      {selectedService && (
        <div className="bf-summary">
          <h3>Booking Summary</h3>

          <div className="bf-summary-row">
            <span>Selected Service</span>
            <strong>{selectedService.title}</strong>
          </div>

          <div className="bf-summary-row">
            <span>Duration</span>
            <strong>{selectedService.duration}</strong>
          </div>

          <div className="bf-summary-row">
            <span>Appointment Date</span>
            <strong>{form.date || "Not selected"}</strong>
          </div>

          <div className="bf-summary-row">
            <span>Appointment Time</span>
            <strong>{form.time || "Not selected"}</strong>
          </div>

          <div className="bf-summary-row">
            <span>Location</span>
            <strong>
              {form.location === "home"
                ? "At Home"
                : "At Salon"}
            </strong>
          </div>

          <div className="bf-summary-total">
            <div>
              <span>Service Price</span>
              <small>Additional charges, if any, excluded</small>
            </div>

            <strong>
              ₹{Number(selectedService.price).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>
      )}

      {errors.general && (
        <div className="bf-general-error" role="alert">
          {errors.general}
        </div>
      )}

      {/* SUBMIT BUTTON */}

      <button
        type="submit"
        className="bf-submit"
        disabled={submitting || services.length === 0}
      >
        {submitting ? (
          "Processing..."
        ) : (
          <>
            <FiCalendar />
            Request Appointment
            <FiArrowRight />
          </>
        )}
      </button>

      <p className="bf-note">
        Appointment requests are subject to availability
        and confirmation by the studio.
      </p>
    </form>
  );
}