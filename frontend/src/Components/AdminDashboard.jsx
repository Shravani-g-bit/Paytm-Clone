// Add these imports at the top
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalLogins: 0,
    successfulTransactions: 0,
    failedTransactions: 0,
  });
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const admin = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!admin || !admin.admin) {
      navigate("/");
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const [statsRes, usersRes, txRes] = await Promise.all([
          axios.get("/api/v1/admin/stats", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("/api/v1/admin/users", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("/api/v1/admin/transactions", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setStats(statsRes.data);
        setUsers(usersRes.data);
        setTransactions(txRes.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err.response?.data);
        setError("Failed to fetch dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [admin, token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/v1/admin/user/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  const handleBlock = async (id) => {
    try {
      await axios.put(`/api/v1/admin/user/${id}/block`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(prev => prev.map(u => u._id === id ? { ...u, status: "blocked" } : u));
    } catch (err) {
      alert("Failed to block user");
    }
  };

  const filteredUsers = users.filter(u =>
    (u.name || `${u.firstName} ${u.lastName}`).toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!admin || !admin.admin) return null;
  if (loading) return <div style={{ padding: "20px", textAlign: "center" }}>Loading dashboard...</div>;
  if (error) return <div style={{ padding: "20px", textAlign: "center", color: "red" }}>{error}</div>;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Your original dashboard cards remain unchanged above */}

      {/* 🔍 Search Users */}
      <input
        type="text"
        placeholder="Search users by name or email"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ margin: '40px 0 20px', padding: '10px', width: '100%', maxWidth: '400px' }}
      />

      {/* 👥 User Table */}
      <h2 style={{ marginBottom: '10px', color: '#333' }}>All Users</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Balance</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user._id}>
              <td>{user.name || `${user.firstName} ${user.lastName}`}</td>
              <td>{user.email}</td>
              <td>₹{user.balance}</td>
              <td>{user.status || "active"}</td>
              <td>
                <button onClick={() => handleDelete(user._id)} style={deleteBtn}>Delete</button>
                <button onClick={() => handleBlock(user._id)} style={blockBtn}>Block</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 💸 Transaction Table */}
      <h2 style={{ marginTop: '40px', marginBottom: '10px', color: '#333' }}>All Transactions</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx._id}>
              <td>{tx.userId}</td>
              <td>{tx.type}</td>
              <td>₹{tx.amount}</td>
              <td>{tx.status}</td>
              <td>{new Date(tx.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Styles
const cardStyle = {
  backgroundColor: '#f8f9fa',
  border: '1px solid #e9ecef',
  borderRadius: '8px',
  padding: '25px',
  textAlign: 'center',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
};

const cardTitleStyle = {
  fontSize: '1.2rem',
  color: '#6c757d',
  marginBottom: '10px',
};

const cardCountStyle = {
  fontSize: '3rem',
  fontWeight: 'bold',
  color: '#333',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginBottom: '40px',
};

const deleteBtn = {
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  borderRadius: '4px',
  marginRight: '5px',
  cursor: 'pointer',
};

const blockBtn = {
  backgroundColor: '#ffc107',
  color: '#333',
  border: 'none',
  padding: '5px 10px',
  borderRadius: '4px',
  cursor: 'pointer',
};

export default AdminDashboard;
