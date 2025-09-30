// src/components/WaterBillPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function WaterBillPage() {
  const navigate = useNavigate();
  const [consumerId, setConsumerId] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedBoard, setSelectedBoard] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState('');

  const handleProceed = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/LoginSignup");
      return;
    }

    if (!consumerId || !selectedState || !selectedBoard) {
      alert("Please fill all fields before proceeding.");
      return;
    }

    // ✅ Clear previous messages
    setPaymentError('');
    setPaymentSuccess('');

    try {
      // ✅ Step 1: Create Razorpay order
      const orderResponse = await fetch("http://localhost:5000/api/v1/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: 100 }), // Replace with actual bill amount if available
      });

      const order = await orderResponse.json();
      console.log("Received Razorpay order:", order);

      if (!order.id || !order.key_id) {
        throw new Error("Invalid order response from backend");
      }

      // ✅ Step 2: Open Razorpay checkout
      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: "Paytm Clone",
        description: `Water bill for ${consumerId}`,
        order_id: order.id,
        handler: async function (paymentResponse) {
          try {
            // ✅ Step 3: Verify payment
            const verifyResponse = await fetch("http://localhost:5000/api/v1/payment/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                amount: 100,
                type: "water-bill",
                description: `Water bill for ${consumerId} (${selectedBoard}, ${selectedState})`,
              }),
            });

            const verifyResult = await verifyResponse.json();
            if (verifyResult.success) {
              setPaymentSuccess("✅ Payment successful and bill recorded!");
            } else {
              setPaymentError("Payment succeeded but verification failed.");
            }
          } catch (err) {
            console.error("❌ Error verifying payment:", err);
            setPaymentError("Payment succeeded but failed to verify.");
          }
        },
        prefill: {
          name: "Shravani", // Optional: replace with logged-in user name
          contact: "",       // Optional: user phone
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("❌ Error initiating payment:", err);
      setPaymentError("Payment failed to initialize. Please try again.");
    }
  };

  return (
    <div className="bill-payment-form">
      <h2>Pay Water Bill</h2>

      {/* State Selection */}
      <div className="form-group">
        <label>State</label>
        <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
          <option value="">Select a State</option>
          <option value="arunachal-pradesh">Arunachal Pradesh</option>
          {/* Add more states as needed */}
        </select>
      </div>

      {/* Water Board Selection */}
      <div className="form-group">
        <label>Water Board</label>
        <select value={selectedBoard} onChange={(e) => setSelectedBoard(e.target.value)}>
          <option value="">Select a Water Board</option>
          <option value="phed-itanagar">PHED Itanagar & Naharlagun Division</option>
          {/* Add more boards if necessary */}
        </select>
      </div>

      {/* Consumer ID Input */}
      <div className="form-group">
        <label>Consumer ID</label>
        <input 
          type="text" 
          placeholder="Please enter your Consumer ID" 
          value={consumerId}
          onChange={(e) => setConsumerId(e.target.value)}
        />
      </div>

      {/* Proceed Button */}
      <button className="proceed-button" onClick={handleProceed}>
        Proceed
      </button>

      {/* Feedback Messages */}
      {paymentSuccess && <p className="success">{paymentSuccess}</p>}
      {paymentError && <p className="error">{paymentError}</p>}

      {/* Note */}
      <p className="note">
        By continuing, you allow the platform to fetch your current & future bills and remind you.
      </p>
    </div>
  );
}

export default WaterBillPage;
