import React from "react";

// Informational only: the gateway redirect parameters are NOT trusted or displayed.
// Order/payment status must be confirmed server-side from the gateway callback.
export default function Failure() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px", padding: "0 16px" }}>
      <h1>Payment not completed</h1>
      <p>Your payment was not completed and you have not been charged by this page. Please try again or call us for help.</p>
    </div>
  );
}
