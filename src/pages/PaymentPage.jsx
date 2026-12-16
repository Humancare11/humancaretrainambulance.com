import React, { useState } from "react";
import axios from "axios";

// Payment server endpoint (HTTPS) - configured per environment, never hard-coded to localhost.
// The server must compute/validate the amount, sign the PayU hash with the merchant salt (kept
// server-side) and verify the gateway callback. Until it exists the page falls back to the
// hosted payment link already used by the "Online Payment" header button.
const PAYMENT_API_URL = import.meta.env.VITE_PAYMENT_API_URL || "";
const HOSTED_PAYMENT_LINK = "https://pmny.in/KI4pIX0tZoST";
const ALLOWED_GATEWAY_HOSTS = ["secure.payu.in", "test.payu.in"];

function isAllowedGatewayUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ALLOWED_GATEWAY_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

export default function PaymentPage() {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstname: "",
    email: "",
    phone: "",
    amount: "",
    productinfo: "Humancare Train Ambulance Service",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (submitting) return; // no duplicate submissions
    setSubmitting(true);

    try {
      const { data } = await axios.post(PAYMENT_API_URL, form, { timeout: 15000 });

      // Only ever submit to the gateway hosts we expect, over HTTPS.
      if (!data || !isAllowedGatewayUrl(data.payuURL)) {
        throw new Error("Unexpected payment gateway response");
      }

      const paymentForm = document.createElement("form");
      paymentForm.action = data.payuURL;
      paymentForm.method = "POST";

      Object.entries(data).forEach(([key, value]) => {
        if (key === "payuURL") return;
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        paymentForm.appendChild(input);
      });

      document.body.appendChild(paymentForm);
      paymentForm.submit();
    } catch {
      alert("Cannot initiate payment. Please try again or use the Online Payment link.");
      setSubmitting(false);
    }
  };

  if (!PAYMENT_API_URL) {
    return (
      <div style={{ maxWidth: "520px", margin: "auto", padding: "2rem 1rem", textAlign: "center" }}>
        <h2>Online Payment</h2>
        <p>Please use our secure payment link to complete your payment.</p>
        <a href={HOSTED_PAYMENT_LINK} target="_blank" rel="noopener noreferrer">
          Pay securely online
        </a>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "1rem" }}>
      <h2>PayU Payment</h2>
      <form onSubmit={handlePayment}>
        <input
          name="firstname"
          placeholder="Name"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          placeholder="Amount"
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={submitting}>{submitting ? "Please wait..." : "Pay Now"}</button>
      </form>
    </div>
  );
}
