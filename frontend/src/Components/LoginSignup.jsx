import React, { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./LoginSignup.css";

axios.defaults.baseURL = "http://localhost:5000";

const LoginSignup = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    firstName: "",
    lastName: "",
    secretKey: "",
  });

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let url = "";
    if (role === "user") {
      url = isLogin ? "/api/v1/user/login" : "/api/v1/user/register";
    } else if (role === "admin") {
      if (!formData.secretKey) {
        setMessage("Secret Key is required for Admin login");
        return;
      }
      url = "/api/v1/admin/login";
    }

    try {
      const response = await axios.post(url, formData);
      console.log("User/Admin data:", response.data);

      setMessage(response.data.message || "Success!");
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));

      alert("Success!");
      onClose();

      // Redirect after login
      if (role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Error response:", error.response?.data);
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-container">
          <div className="modal-content">
            <div className="modal-header">
              <button className="close-btn" onClick={onClose}>
                &#x2715;
              </button>
            </div>

            <div className="role-select">
              <label>
                <input
                  type="radio"
                  value="user"
                  checked={role === "user"}
                  onChange={() => setRole("user")}
                />
                User
              </label>
              <label>
                <input
                  type="radio"
                  value="admin"
                  checked={role === "admin"}
                  onChange={() => setRole("admin")}
                />
                Admin
              </label>
            </div>

            {role === "user" && (
              <>
                <div className="tabs">
                  <button
                    className={isLogin ? "active" : ""}
                    onClick={() => setIsLogin(true)}
                  >
                    Login
                  </button>
                  <button
                    className={!isLogin ? "active" : ""}
                    onClick={() => setIsLogin(false)}
                  >
                    Sign Up
                  </button>
                </div>

                <form className="form" onSubmit={handleSubmit}>
                  {/* user fields */}
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={isLogin ? "Enter Password" : "Create Password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button type="submit">
                    <Lock size={16} />
                    {isLogin ? "Sign In Securely →" : "Sign Up Securely →"}
                  </button>
                  {message && <p className="error-msg">{message}</p>}
                </form>
              </>
            )}

            {role === "admin" && (
              <form className="form" onSubmit={handleSubmit}>
                <h2>Admin Login</h2>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="password"
                  name="secretKey"
                  placeholder="Enter Secret Key"
                  value={formData.secretKey}
                  onChange={handleChange}
                  required
                />
                <button type="submit">
                  <Lock size={16} /> Admin Login
                </button>
                {message && <p className="error-msg">{message}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
