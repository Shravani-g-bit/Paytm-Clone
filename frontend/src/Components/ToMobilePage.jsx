import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// The following line is commented out to resolve the compilation error.
// import "./ToMobilePage.css"; 

function ToMobilePage() {
    const [recipients, setRecipients] = useState([]);
    const [filteredRecipients, setFilteredRecipients] = useState([]);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [paymentSuccess, setPaymentSuccess] = useState("");
    const [paymentError, setPaymentError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/LoginSignup");
            return;
        }

        axios
            .get("http://localhost:5000/api/v1/user/recipients", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                setRecipients(res.data);
                setFilteredRecipients(res.data);
            })
            .catch((err) => {
                console.error("Failed to fetch recipients:", err);
                setError("Failed to fetch users. Please check your network connection or try again later.");
            });
    }, [navigate]);

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = recipients.filter((user) =>
            user.name.toLowerCase().includes(query)
        );
        setFilteredRecipients(filtered);
    };

    const handleRecipientClick = (user) => {
        setSelectedUser(user);
        setPaymentSuccess("");
        setPaymentError("");
    };

    const handlePayment = async () => {
        if (!amount || isNaN(amount) || amount <= 0) {
            setPaymentError("Please enter a valid amount.");
            return;
        }

        if (!selectedUser) {
            setPaymentError("Please select a recipient.");
            return;
        }

        // ✅ Check if Razorpay script is loaded
        if (typeof window.Razorpay === "undefined") {
            console.error("❌ Razorpay script not loaded.");
            setPaymentError("Payment gateway not initialized. Please refresh the page.");
            return;
        }

        // Clear previous payment status messages
        setPaymentSuccess("");
        setPaymentError("");

        try {
            const token = localStorage.getItem("token");
            if (!token) {
                setPaymentError("Authentication failed. Please log in again.");
                navigate("/LoginSignup");
                return;
            }

            // ✅ Log amount being sent
            console.log("Sending amount to backend:", Number(amount));

            // Create Razorpay order
            const orderResponse = await axios.post(
                "http://localhost:5000/api/v1/payment/create-order",
                {
                    amount: Number(amount),
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            const order = orderResponse.data;

            // ✅ Log order response
            console.log("Received order from backend:", order);

            const options = {
                key: order.key_id,
                amount: order.amount,
                currency: order.currency,
                name: "Paytm Clone",
                description: "Mobile Payment",
                order_id: order.id,
                handler: async function (paymentResponse) {
                    try {
                        await axios.post(
                            "http://localhost:5000/api/v1/payment/verify",
                            {
                                razorpay_order_id: paymentResponse.razorpay_order_id,
                                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                                razorpay_signature: paymentResponse.razorpay_signature,
                                amount: Number(amount),
                                type: "mobile-recharge",
                                description: `Mobile recharge for ${selectedUser.phone}`,
                            },
                            {
                                headers: { Authorization: `Bearer ${token}` },
                            }
                        );

                        setPaymentSuccess("Payment successful and transaction saved!");
                        setPaymentError("");
                        setAmount("");
                        setMessage("");
                        setSelectedUser(null);
                    } catch (saveError) {
                        console.error("Error saving transaction history:", saveError);
                        setPaymentError("Payment successful, but failed to save history.");
                    }
                },
                prefill: {
                    name: selectedUser ? selectedUser.name : "",
                    contact: selectedUser ? selectedUser.phone : "",
                },
                notes: {
                    message: message,
                },
                theme: {
                    color: "#F37254",
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error("Error in handlePayment:", error);
            if (error.response && error.response.status === 403) {
                setPaymentError("Authentication failed. Please log in again.");
            } else {
                // ✅ Log full error response
                console.error("Full error response:", error.response?.data);
                setPaymentError("Payment failed to initialize: " + (error.response?.data?.error || error.message));
            }
        }
    };

    return (
        <div className="to-mobile-container">
            <h2>Select a User to Pay</h2>
            {error && <p className="error">{error}</p>}
            <input
                type="text"
                placeholder="Search users..."
                onChange={handleSearch}
                className="search-input"
            />
            <div className="recipient-list">
                {filteredRecipients.map((user) => (
                    <div
                        className="recipient-card"
                        key={user._id}
                        onClick={() => handleRecipientClick(user)}
                    >
                        <div className="avatar">{user.name.charAt(0)}</div>
                        <div className="info">
                            <p className="name">{user.name}</p>
                            <p className="phone">{user.phone}</p>
                        </div>
                    </div>
                ))}
            </div>
            {selectedUser && (
                <div className="payment-box">
                    <h3>Verified User: {selectedUser.name}</h3>
                    <p>Phone: {selectedUser.phone}</p>
                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Enter message (optional)"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                    <button onClick={handlePayment}>Pay Now</button>
                    {paymentSuccess && <p className="success">{paymentSuccess}</p>}
                    {paymentError && <p className="error">{paymentError}</p>}
                </div>
            )}
        </div>
    );
}

export default ToMobilePage;
