import React from "react";


const Payments = () => {
  return (
    <div className="payments-container">
      <div className="payments-text">
        <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757509200/paytm_business_mbfcwz.png" alt="Paytm for Business" className="business-logo" />
        <h1>
          Accept payments <br />
          <span className="highlight">online & offline</span>
        </h1>
        <p>
          Millions of small & big businesses use Paytm to accept payments anywhere any time with a wide range of solutions for all kind of merchants.
        </p>
        <a href="https://business.paytm.com/" target="_blank" rel="noreferrer"className="learn-more">Learn More →</a>
      </div>

      <div className="payments-image">
        <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757509177/Business_ugdpcy.avif" alt="Paytm Business UI" />
      </div>
    </div>
  );
}

export default Payments;
