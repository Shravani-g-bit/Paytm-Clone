import React, { useState, useEffect } from "react";

const DthRechargePage = ({ razorpayKey }) => {
  const [dthOperator, setDthOperator] = useState("");
  const [customerNumber, setCustomerNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentLoading, setPaymentLoading] = useState(false);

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
    if (!dthOperator || !customerNumber || !amount) {
      alert("Please fill in all the details.");
      return;
    }

    setPaymentLoading(true);

    const options = {
      key: razorpayKey,
      amount: amount * 100, // Amount is in paise
      currency: "INR",
      name: "DTH Recharge",
      description: `DTH Recharge for Customer ID: ${customerNumber}`,
      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: customerNumber,
      },
      theme: {
        color: "#1e88e5",
      },
      handler: function (response) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
        setPaymentLoading(false);
        // Backend verification would happen here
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
    <div className="dth-recharge-container">
      <div className="recharge-form-box">
        <h2>Recharge DTH or TV</h2>
        <div className="form-group">
          <label htmlFor="dthOperator">DTH Operator</label>
          <input
            type="text"
            id="dthOperator"
            value={dthOperator}
            onChange={(e) => setDthOperator(e.target.value)}
            placeholder="Airtel Digital TV"
          />
        </div>

        <div className="form-group">
          <label htmlFor="customerNumber">Mobile Number or Customer ID</label>
          <input
            type="text"
            id="customerNumber"
            value={customerNumber}
            onChange={(e) => setCustomerNumber(e.target.value)}
            placeholder="Enter your Registered Mobile Number or 10 digit Customer ID"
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
        <h3>DTH Operator</h3>
        <div className="logo-row">
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757917957/Tata-Play_a67x2d.png" alt="Tata Play" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757917968/Airtel-Digital-TV_d5y3l4.png" alt="Airtel Digital TV" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757917947/Sun-Direct_v5t6j9.png" alt="Sun Direct" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757917937/Dish-TV_m1n4q2.png" alt="Dish TV" />
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757917926/d2h_g9m2p4.png" alt="d2h" />
        </div>
      </div>
    </div>
  );
};

export default DthRechargePage;