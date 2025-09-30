import React from 'react';


function Investment(){
   return (
    <div className="investment-container">
      <div className="text-section">
        <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757506452/Paytm_Money_hzgq17.webp" alt="Paytm Money Logo" className="logo" />
        <h1>
          Everything you need to <br /> start your <span className="highlight">investment journey</span>
        </h1>
        <p>
          Whether you're a beginner or pro, Paytm Money helps you invest smarter and achieve financial independence. Get access to expert opinion, mutual fund SIP, F&O trading, and much more – all in one app.
        </p>
        <a href="https://www.paytmmoney.com/" target="_blank" rel="noreferrer"className="learn-more">Learn More</a>
        <p className="disclaimer">
          Investments in the securities market are subject to market risks, read all the related documents carefully before investing. For complete Terms & Conditions and Disclaimers visit: <a href="https://www.paytmmoney.com/stocks/policies/terms" target="_blank" rel="noopener noreferrer">https://www.paytmmoney.com/stocks/policies/terms</a>
        </p>
      </div>
      <div className="image-section">
        <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757506311/phone_lumetm.avif" alt="App Preview" className="phone-image" />
      </div>
    </div>
  );
        
    
}

export default Investment;