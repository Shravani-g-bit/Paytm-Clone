import React, { useEffect, useState } from "react";
import axios from "axios";


axios.defaults.baseURL = "http://localhost:5000";

function BalancePage() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [view, setView] = useState("balance");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please log in to view your account details.");
      setLoading(false);
      return;
    }

    const fetchBalance = async () => {
      try {
        const res = await axios.get("/api/v1/accounts/balance", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBalance(res.data.balance || 0);
      } catch (err) {
        console.error("❌ Error fetching balance:", err.response?.data || err.message);
        setError("Failed to fetch balance. Please try again.");
      }
    };

    const fetchHistory = async () => {
      try {
        const res = await axios.get("/api/v1/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(res.data || []);
      } catch (err) {
        console.error("❌ Error fetching history:", err.response?.data || err.message);
        setError("Failed to fetch transaction history.");
      }
    };

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      await fetchBalance();
      await fetchHistory();
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  if (error) return <div className="error">{error}</div>;

  return (
    <div className="balance-page">
      <h2>Balance & History</h2>

      <div className="tab-buttons">
        <button
          onClick={() => setView("balance")}
          className={view === "balance" ? "active" : ""}
        >
          Balance
        </button>
        <button
          onClick={() => setView("history")}
          className={view === "history" ? "active" : ""}
        >
          History
        </button>
      </div>

      {view === "balance" && (
        <div className="balance-box">
          <h3>Your Current Balance</h3>
          <div className="balance-amount">₹{balance}</div>
          <p>This is your available balance.</p>
        </div>
      )}

      {view === "history" && (
        <div className="history-box">
          <h3>Transaction History</h3>
          {transactions.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Recipient</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, index) => (
                  <tr key={index}>
                    <td>{new Date(tx.date).toLocaleString()}</td>
                    <td>{tx.type}</td>
                    <td>₹{tx.amount}</td>
                    <td>{tx.recipientName || "-"}</td>
                    <td className={`status ${tx.status.toLowerCase()}`}>
                      {tx.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default BalancePage;
