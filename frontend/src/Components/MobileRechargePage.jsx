import React, { useState, useEffect } from "react";

const MobileRechargePage = ({ razorpayKey }) => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [operator, setOperator] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Load the Razorpay script dynamically
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleRecharge = async () => {
    if (!mobileNumber || !operator || !amount) {
      alert("Please fill in all the details.");
      return;
    }

    setPaymentLoading(true);

    const options = {
      key: razorpayKey, // Replace with your actual key
      amount: amount * 100, // Amount is in paise
      currency: "INR",
      name: "Mobile Recharge",
      description: `Recharge for ${mobileNumber} on ${operator}`,
      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: mobileNumber,
      },
      theme: {
        color: "#1e88e5",
      },
      handler: function (response) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
        setPaymentLoading(false);
        // You would typically send payment details to a backend for verification here
      },
      modal: {
        ondismiss: function () {
          setPaymentLoading(false);
        },
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <div className="mobile-recharge-container">
      <div className="recharge-form-box">
        <h2>Recharge or Pay Mobile Bill</h2>
        <div className="radio-options">
          <label className="radio-label">
            <input type="radio" name="rechargeType" defaultChecked />
            Prepaid
          </label>
          <label className="radio-label">
            <input type="radio" name="rechargeType" />
            Postpaid
          </label>
        </div>

        <div className="form-group">
          <label htmlFor="mobileNumber">Mobile Number</label>
          <input
            type="tel"
            id="mobileNumber"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="Mobile Number"
          />
        </div>

        <div className="form-group">
          <label htmlFor="operator">Operator</label>
          <input
            type="text"
            id="operator"
            value={operator}
            onChange={(e) => setOperator(e.target.value)}
            placeholder="Operator"
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
          />
          <a href="#" className="browse-plans-link">
            Browse Plans
          </a>
        </div>

        <button
          className="recharge-button"
          onClick={handleRecharge}
          disabled={paymentLoading}
        >
          {paymentLoading ? "Processing..." : "Proceed to Recharge"}
        </button>
      </div>

      <div className="operator-logos">
        <h3>Select an Operator</h3>
        <div className="logo-row">
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757912384/Airtel_Logo_t7fokm.png" alt="Airtel" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757912361/Vodafone-Idea-Logo-removebg-preview_wz3p8e.png" alt="Vi" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757912373/Jio_Logo-removebg-preview_j0j0g5.png" alt="Jio" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757912349/BSNL_Logo-removebg-preview_y79k4w.png" alt="BSNL" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757912341/MTNL_Logo_mtu6ou.png" alt="MTNL" />
        </div>
      </div>
    </div>
  );
};

export default MobileRechargePage;