
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function ElectricityBillPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('board'); // 'board' or 'apartment'
  const [selectedState, setSelectedState] = useState('');
  const [selectedBoard, setSelectedBoard] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [consumerNumber, setConsumerNumber] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState('');

  const states = [
    "Arunachal Pradesh", "Andhra Pradesh", "Assam", "Bihar", "Chandigarh", "Goa", "Gujarat",
    "Haryana", "Maharashtra", "Jammu & Kashmir", "Kerala", "West Bengal", "Manipur"
  ];

  const cities = [
    "Ahmed Nagar", "Ahmedabad", "Alappuzha", "Alwar", "Ambala", "Amravati", "Anand", "Aurangabad",
    "BARDHAMAN", "Bardhaman", "Beed", "Bengaluru", "Birbhum", "Chennai", "Ernakulam", "Faridabad",
    "Ghaziabad", "Gurugram", "Hooghly", "Hyderabad", "Jaipur", "Karnal", "Kochi", "Kolkata",
    "Madurai", "Mohali", "Mumbai", "Nashik", "New Delhi", "Noida", "Port Blair", "Pune", "Raigad",
    "Ramanagar", "Siliguri", "Surat", "Thane", "Thiruvananthapuram", "Tikamgarh", "Tripunithura",
    "Vadodara", "Varanasi", "Visakhapatnam"
  ];

  const handleProceed = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/LoginSignup");
      return;
    }

    if (!consumerNumber || (mode === 'board' && (!selectedState || !selectedBoard)) || (mode === 'apartment' && !selectedCity)) {
      alert("Please fill all required fields.");
      return;
    }

    setPaymentError('');
    setPaymentSuccess('');

    try {
      const orderResponse = await fetch("http://localhost:5000/api/v1/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: 150 }),
      });

      const order = await orderResponse.json();
      if (!order.id || !order.key_id) throw new Error("Invalid order response");

      const description =
        mode === 'board'
          ? `Electricity bill for ${consumerNumber} (${selectedBoard}, ${selectedState})`
          : `Electricity bill for ${consumerNumber} (Apartment in ${selectedCity})`;

      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: "Paytm Clone",
        description,
        order_id: order.id,
        handler: async function (paymentResponse) {
          try {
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
                amount: 150,
                type: "electricity-bill",
                description,
              }),
            });

            const verifyResult = await verifyResponse.json();
            if (verifyResult.success) {
              setPaymentSuccess("✅ Payment successful and bill recorded!");
            } else {
              setPaymentError("Payment succeeded but verification failed.");
            }
          } catch (err) {
            setPaymentError("Payment succeeded but failed to verify.");
          }
        },
        prefill: {
          name: "Shravani",
          contact: "",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setPaymentError("Payment failed to initialize. Please try again.");
    }
  };

  return (
    <div className="electricity-container">
      <h2>Pay Electricity Bill</h2>

      <div className="mode-toggle">
        <button className={mode === 'board' ? 'active' : ''} onClick={() => setMode('board')}>
          Electricity Boards
        </button>
        <button className={mode === 'apartment' ? 'active' : ''} onClick={() => setMode('apartment')}>
          Apartments
        </button>
      </div>

      {mode === 'board' && (
        <>
          <div className="form-group">
            <label>State</label>
            <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
              <option value="">Select a State</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Electricity Board</label>
            <select value={selectedBoard} onChange={(e) => setSelectedBoard(e.target.value)}>
              <option value="">Select a Board</option>
              <option value="dopap">Arunachal Pradesh Power (DOPAP)</option>
              {/* Add more boards if needed */}
            </select>
          </div>
        </>
      )}

      {mode === 'apartment' && (
        <div className="form-group">
          <label>City</label>
          <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
            <option value="">Select a City</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
      )}

      <div className="form-group">
        <label>Consumer Number</label>
        <input
          type="text"
          placeholder="Enter 11 digit Consumer Number"
          value={consumerNumber}
          onChange={(e) => setConsumerNumber(e.target.value)}
        />
      </div>

      <button className="proceed-button" onClick={handleProceed}>
        Proceed
      </button>

      {paymentSuccess && <p className="success">{paymentSuccess}</p>}
      {paymentError && <p className="error">{paymentError}</p>}
    </div>
  );
}

export default ElectricityBillPage;
