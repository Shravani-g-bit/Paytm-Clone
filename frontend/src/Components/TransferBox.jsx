import React from "react";
import { useNavigate } from "react-router-dom";

function TransferBox() {
  const navigate = useNavigate();

  const handleOptionClick = (action) => {
    if (action === "Balance & History") {
      navigate("/balance");
    } else if (action === "To Mobile") {
      navigate("/to-mobile");
    } else if (action === "To Bank A/C") {
      navigate("/bank-transfer");
    }
  };
// Handler for all Recharge options
  const handleRechargeClick = (action) => {
    if (action === "Mobile Recharge") {
      navigate("/mobile-recharge");
    } else if (action === "DTH Recharge") {
      navigate("/dth-recharge");
    }
  };

// Handler for all Bill Payment options
  const handleBillPaymentClick = (action) => {
    if (action === "Electricity Bill") {
      navigate("/electricity-bill");
    } else if (action === "Water Bill") {
      navigate("/water-bill");
    }
  };


  return (
    <div className="transfer-box-container" style={{ display: 'flex' }}>
      {/* 1. Money Transfer Section */}
      <div className="transfer-box">
        <h2>Money Transfer</h2>
          <div className="options-row" style={{ display: 'flex', gap: '30px' }}>
          <div
            className="option"
            data-action="To Mobile"
            onClick={() => handleOptionClick("To Mobile")}
            style={{ cursor: "pointer" }}
          >
            <div className="icon-wrapper">
              <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757486319/mobile_cabn6j.avif" alt="To Mobile" />
            </div>
            <p><b>To Mobile</b></p>
          </div>


          {/* Balance & History */}
          <div
            className="option"
            data-action="Balance & History"
            onClick={() => handleOptionClick("Balance & History")}
            style={{ cursor: "pointer" }}
          >
            <div className="icon-wrapper">
              <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757606990/balance_r4l2i9.png" alt="Balance & History" />
            </div>
            <p><b>Balance & History</b></p>
          </div>
        </div>
      </div>

      {/* 2. Recharges Section */}
      <div className="empty-space" style={{ marginLeft: '108px' }}>
        <div className="recharge-box">
          <h2>Recharges</h2>
          <div className="recharge-options" style={{ display: 'flex', flexDirection: 'row', gap: '40px', marginTop: '35px' }}>
            {/* Mobile Recharge */}
            <div
              className="recharge-option"
              onClick={() => handleRechargeClick("Mobile Recharge")}
              style={{ cursor: "pointer" }}
            >
              <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757486319/mobile_cabn6j.avif" alt="Mobile Recharge" width="24" />
              <p><b>Mobile Recharge</b></p>
            </div>

            {/* DTH Recharge */}
            <div
              className="recharge-option"
              onClick={() => handleRechargeClick("DTH Recharge")}
              style={{ cursor: "pointer" }}
            >
              <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757649770/DTH_wawdtk.avif" alt="DTH Recharge" width="24" />
              <p><b>DTH Recharge</b></p>
            </div>
          </div>
        </div>
      </div>
      
      {/* 3. Bill Payments Section */}
      <div className="empty-space" style={{ marginLeft: '109px' }}>
        <div className="bill-payments-box">
          <h2>Bill Payments</h2>
          <div className="bill-options" style={{ display: 'flex', flexDirection: 'row', gap: '40px', marginTop: '35px' }}>
            {/* Electricity Bill */}
            <div
              className="bill-option"
              onClick={() => handleBillPaymentClick("Electricity Bill")}
              style={{ cursor: "pointer" }}
            >
              <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1758124700/electricity_antjtp.avif" alt="Electricity Bill" width="24" />
              <p><b>Electricity Bill</b></p>
            </div>

            {/* Water Bill */}
            <div
              className="bill-option"
              onClick={() => handleBillPaymentClick("Water Bill")}
              style={{ cursor: "pointer" }}
            >
              <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1758124683/water_dk7mdq.avif" alt="Water Bill" width="24" />
              <p><b>Water Bill</b></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransferBox;