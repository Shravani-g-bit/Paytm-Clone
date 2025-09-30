import React, { useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import LoginSignup from "./Components/LoginSignup";
import Offers from "./Components/Offer";
import TransferBox from "./Components/TransferBox";
import Investment from "./Components/Investment";
import Support from "./Components/Support";
import CreditCard from "./Components/CreditCard";
import Footer from "./Components/Footer";
import BalancePage from "./Components/balancePage";
import ToMobilePage from "./Components/ToMobilePage";
import Bankaccount from "./Components/bankaccount";
import Payments from "./Components/Payments";
import MobileRechargePage from "./Components/MobileRechargePage";
import DthRechargePage from "./Components/DthRechargePage";
import ElectricityBillPage from "./Components/ElectricityBillPage";
import WaterBillPage from "./Components/WaterBillPage";
import AdminDashboard from "./Components/AdminDashboard";

import "./style.css";

// ✅ Helper to check if user is admin
const getUserRole = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.admin ? "admin" : "user";
};

// This component combines all elements for the main landing page
const HomePage = ({ onLoginClick }) => {
  return (
    <>
      <Navbar onLoginClick={onLoginClick} />
      <Hero />
      <Offers />
      <TransferBox />
      <Investment />
      <Support />
      <CreditCard />
      <Bankaccount />
      <Footer />
    </>
  );
};

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      {/* The Login/Signup modal is rendered conditionally outside of Routes */}
      {showModal && <LoginSignup onClose={() => setShowModal(false)} />}

      <Routes>
        {/* Route for the main page */}
        <Route path="/" element={<HomePage onLoginClick={() => setShowModal(true)} />} />
        
        {/* ✅ Protected Admin Dashboard Route */}
        <Route
          path="/admin-dashboard"
          element={getUserRole() === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
        />

        {/* All other specific routes for different pages */}
        <Route path="/LoginSignup" element={<LoginSignup />} />
        <Route path="/balance" element={<BalancePage />} />
        <Route path="/to-mobile" element={<ToMobilePage />} />
        <Route path="/bankaccount" element={<Bankaccount />} />
        <Route path="/payments" element={<Payments />} />
        <Route
          path="/mobile-recharge"
          element={<MobileRechargePage razorpayKey="rzp_test_RJqUJN9eIMfVSQ" />}
        />
        <Route
          path="/dth-recharge"
          element={<DthRechargePage razorpayKey="rzp_test_RJqUJN9eIMfVSQ" />}
        />
        <Route
          path="/electricity-bill"
          element={<ElectricityBillPage razorpayKey="rzp_test_RJqUJN9eIMfVSQ" />}
        />
        <Route
          path="/Water-bill"
          element={<WaterBillPage razorpayKey="rzp_test_RJqUJN9eIMfVSQ" />}
        />
      </Routes>
    </div>
  );
}

export default App;
