import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link

function Navbar({ onLoginClick }) {
  const [openMenu, setOpenMenu] = useState(null);

  const handleMouseEnter = (menu) => {
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    setOpenMenu(null);
  };

  return (
    <header>
      {/* Logo */}
      <nav className="logo">
        <img
          src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757483444/oegwycdq9ryaxzxxsqsf.svg"
          alt="paytmlogo"
          className="logo"
        />
      </nav>

      {/* Menu */}
      <nav className="navbar">
        <ul>
          <div className="dropdown">
            <li className="dropbtn">
              <Link to="/">Recharge</Link>
            </li>
            <div className="dropdown-content">
              <Link to="/mobile-recharge">Mobile Recharge</Link>
              <Link to="/electricity-bill">Electricity Bill</Link>
              <Link to="/muncipal-bill">Muncipal Bill</Link>
              <Link to="/water-bill">Water Bill</Link>
              <Link to="/gas-cylinder">Gas & Cylinder Bill</Link>
              <Link to="/loan-emi">Loan EMI</Link>
              <Link to="/challan">Challan</Link>
            </div>
          </div>

          <div className="dropdown">
            <li className="dropbtn">
              <Link to="/tickets">Tickets</Link>
            </li>
            <div className="dropdown-content">
              <Link to="/movie-ticket">Movie Ticket</Link>
              <Link to="/flight-ticket">Flight Ticket</Link>
              <Link to="/train-ticket">Train Ticket</Link>
              <Link to="/bus-ticket">Bus Ticket</Link>
            </div>
          </div>

          {/* Payments & Services */}
          <div className="dropdown">
            <li>
              <Link to="/payments-services">Payments & Services</Link>
            </li>
            <div className="dropdown-content">
              {/* Payments */}
              <div
                className="dropdown-item"
                onMouseEnter={() => handleMouseEnter("payments")}
                onMouseLeave={handleMouseLeave}
              >
                <Link to="/payments">Payments ▸</Link>
                {openMenu === "payments" && (
                  <div className="sub-dropdown">
                    <Link to="/bill-payments">Bill Payments & Recharges</Link>
                    <Link to="/send-money">Send Money to Anyone</Link>

                    {/* Online Payments */}
                    <div
                      className="dropdown-item"
                      onMouseEnter={() => handleMouseEnter("online")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link to="/online-payments">Online Payments ▸</Link>
                      {openMenu === "online" && (
                        <div className="sub-dropdown">
                          <Link to="/payment-gateway">Payment Gateway</Link>
                          <Link to="/payment-links">Payment Links</Link>
                          <Link to="/upi-payments">UPI Payments</Link>
                          <Link to="/subscriptions">Subscriptions</Link>
                          <Link to="/settlements">Settlements</Link>
                        </div>
                      )}
                    </div>

                    {/* Offline Payments */}
                    <div
                      className="dropdown-item"
                      onMouseEnter={() => handleMouseEnter("offline")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link to="/offline-payments">Offline Payments ▸</Link>
                      {openMenu === "offline" && (
                        <div className="sub-dropdown">
                          <Link to="/paytm-qr">Paytm QR</Link>
                          <Link to="/soundbox">Soundbox™</Link>
                          <Link to="/pos">All-in-One POS</Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Loans & Credit Cards */}
              <div
                className="dropdown-item"
                onMouseEnter={() => handleMouseEnter("loans")}
                onMouseLeave={handleMouseLeave}
              >
                <Link to="/loans">Loans & Credit cards ▸</Link>
                {openMenu === "loans" && (
                  <div className="sub-dropdown">
                    <Link to="/credit-cards">Credit cards</Link>
                    <Link to="/personal-loan">Personal Loan</Link>
                    <Link to="/credit-report">Credit report</Link>
                    <Link to="/loan-against-gold">Loan against gold</Link>
                    <Link to="/paytm-postpaid">Paytm Postpaid</Link>
                  </div>
                )}
              </div>

              {/* Wealth */}
              <div
                className="dropdown-item"
                onMouseEnter={() => handleMouseEnter("wealth")}
                onMouseLeave={handleMouseLeave}
              >
                <Link to="/wealth">Wealth ▸</Link>
                {openMenu === "wealth" && (
                  <div className="sub-dropdown">
                    <Link to="/stocks">Stocks</Link>
                    <Link to="/mutual-funds">Mutual Funds</Link>
                    <Link to="/f&o">F&O</Link>
                    <Link to="/pension">Pension (NPS)</Link>
                    <Link to="/ipo">IPO</Link>
                    <Link to="/etf">ETF</Link>
                    <Link to="/paytm-gold">Paytm Gold</Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="dropdown">
            <li className="dropbtn">
              <Link to="/company">Company</Link>
            </li>
            <div className="dropdown-content">
              <Link to="/about">About</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/customer-care">Customer Care</Link>
              <Link to="/terms">Terms Condition</Link>
            </div>
          </div>
        </ul>
      </nav>

      {/* Login icon */}
      <nav className="login-nav">
        <button
          className="circle-button"
          onClick={onLoginClick}
          title="Login / Sign Up"
        >
          <img
            src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757484670/logoutImg_x1nnja.svg"
            alt="login icon"
          />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;