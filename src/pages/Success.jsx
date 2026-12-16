import React from "react";

// Informational only: the gateway redirect parameters are NOT trusted or displayed.
// Order/payment status must be confirmed server-side from the gateway callback.
export default function Success() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px", padding: "0 16px" }}>
      <h1>Payment received</h1>
      <p>Thank you. Your payment is being confirmed by our payment partner; we will contact you shortly. If you have any questions, please call us.</p>
    </div>
  );
}
