import React from 'react';
function CreditCard() {
  return (
    <section className="combined-section">

      {/* Left Section: Credit Cards */}
      <div className="credit-cards">
        <div className="credit-card">
          <div className="section-header">
            <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757485712/small_credit_cards_pnjgjo.avif" alt="Credit Cards" />
          </div>
          <h2>One destination for <span>Credit Card</span></h2>
          <p>Paytm HDFC, SBI Card & Axis Bank Credit Card with assured cashback and incredible offers</p>
          <a href="#" className="apply-btn">Apply Now</a>
          <div className="bank-logo">
            <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757484753/SBI_yimvuo.avif" alt="SBI" />
          </div>
        </div>
        <div className="Cards-image">
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757485770/Credit_cards_lnbfeu.avif" alt="Credit Cards" />
        </div>
      </div>

      {/* Right Section: Insurance */}
      <div className="insurance">
        <div className="right-content">
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757485643/insurance_jbnn1w.png" alt="paytm logo" className="logo" />
          <h2>Insurance ka <span className="spark">Super Market</span></h2>
          <p>A smart, Simple & Transparent Platform to explore & purchase Insurance.</p>
          <button className="cta-btn">Get It Now</button>
        </div>
        <div className="right-image">
          <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757484955/Family_g7c0et.avif" alt="Family image" />
        </div>
      </div>

    </section>
  );
}

export default CreditCard;
