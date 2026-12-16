import React, { useRef, useState } from "react";
import "./contactsection.css";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Same-origin PHP endpoint (backend/routes/contact.php); override for other hosts via VITE_CONTACT_API_URL.
  const CONTACT_API_URL =
    import.meta.env.VITE_CONTACT_API_URL || "/backend/api/contact";
  const startedAt = useRef(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const inFlight = useRef(false); // synchronous guard (state updates are async)

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return; // prevents duplicate submissions on double click
    inFlight.current = true;
    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          website: e.target.elements.website?.value || "", // honeypot (must stay empty)
          started_at: startedAt.current,
        }),
      });

      let result = {};
      try {
        result = await res.json();
      } catch {
        // non-JSON response -> handled below
      }

      const wasStored =
        result?.success === true &&
        result?.data?.stored === true &&
        Number.isInteger(Number(result?.data?.enquiry_id)) &&
        Number(result.data.enquiry_id) > 0;
      if (res.ok && wasStored) {
        const emailSent = result.data.email_status === "sent";
        setStatus({
          type: emailSent ? "success" : "notice",
          message: emailSent
            ? result.message ||
              "Your enquiry has been saved and our team has been notified."
            : "Your enquiry has been received. For an urgent response, call +91 98339 97373.",
        });
        setFormData({
          name: "",
          email: "",
          number: "",
          service: "",
          message: "",
        });
        startedAt.current = Date.now();
      } else {
        setStatus({
          type: "error",
          message: result.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-section-container">
      {/* Left Column */}
      <div className="contact-info-column">
        <h2 className="contact-title">
          Talk With <span className="highlight-text">Experts</span>
        </h2>
        <p className="contact-description">
          Contact Humancare Train Ambulance for quick response, medical
          readiness, and trusted rail ambulance service — because every journey
          deserves expert care.{" "}
        </p>
        <div className="contact-details">
          <p>
            Phone: <a href="tel:+919833997373">+919833997373</a>
          </p>
          <p>
            Email:{" "}
            <a href="mailto:ops@humancareworldwide.com">
              ops@humancareworldwide.com
            </a>
          </p>
        </div>
        <p className="company-name">Humancare Train Ambulance Services</p>
        <div className="action-buttons">
          <a href="tel:+919833997373" className="call-now-button">
            Call Now
          </a>
          <a
            href="https://wa.me/919833997373"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Right Column */}
      <div className="contact-form-column">
        <form className="contact-form" onSubmit={handleSubmit}>
          {status.message && (
            <p
              className={`contact-form-status contact-form-status--${status.type}`}
              role={status.type === "error" ? "alert" : "status"}
              aria-live={status.type === "error" ? "assertive" : "polite"}
            >
              {status.message}
            </p>
          )}

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            aria-label="Name"
            className="form-input"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            aria-label="Email"
            className="form-input"
            required
          />

          {/* <input
            type="text"
            name="number"
            value={formData.number}
            onChange={handleChange}
            placeholder="Number"
            aria-label="Phone number"
            className="form-input"
          /> */}

          <input
            type="text"
            name="number"
            value={formData.number}
            onChange={handleChange}
            placeholder="Number"
            className="form-input"
            required
          />

          <select
            name="service"
            aria-label="Service or enquiry type"
            value={formData.service}
            onChange={handleChange}
            className="form-input form-select"
            required
          >
            <option value="">--Please choose an option--</option>
            <option value="train-ambulance">Train Ambulance</option>
            {/* <option value="emergency">Emergency Medical Services</option> */}
            <option value="air-ambulance">Air Ambulance</option>
            <option value="medical-evacuation">Medical Evacuation</option>
            <option value="other">Other Inquiry</option>
          </select>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            aria-label="Message"
            className="form-textarea"
          ></textarea>

          {/* honeypot: hidden from people, bots fill it in */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-9999px",
              width: 1,
              height: 1,
              opacity: 0,
            }}
          />

          <button
            type="submit"
            className="send-enquiry-button"
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Send Enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;
