
import ServiceBookingFormStyles from "./ServiceBookingForm.module.css";
import React, { useState } from "react";

export const ServiceBookingForm = () => {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          phone: phone.startsWith("0") ? "254" + phone.slice(1) : phone,
          accountReference: "ServicePayment",
          transactionDesc: "Payment for service booking",
        }),
      });
      const data = await res.json();
      if (data.error) {
        setStatus("Payment failed: " + data.error);
      } else {
        setStatus("Payment initiated. Check your phone to complete the payment.");
      }
    } catch (err) {
      setStatus("Payment failed: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className={ServiceBookingFormStyles.container}>
      <h2>Pay with M-Pesa</h2>
      <form onSubmit={handleSubmit}>
        <label>Phone Number (07...):</label>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          required
          pattern="0[7-9][0-9]{8}"
          placeholder="07XXXXXXXX"
        />
        <label>Amount (KES):</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
          min="1"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Pay Now'}
        </button>
      </form>
      {status && (
        <div className={
          ServiceBookingFormStyles.status + ' ' +
          (status.startsWith('Payment failed') ? ServiceBookingFormStyles.error : ServiceBookingFormStyles.success)
        }>
          {status}
        </div>
      )}
    </div>
  );
};
