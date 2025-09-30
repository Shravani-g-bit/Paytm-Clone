import React from "react";
function Bankaccount() {
  return (
    <div className="bank">
      <div className="left">
        <img src="\image\logo_new.png.svg" alt=""></img>
        <h2>
          Pay anyone directly <br />
          from your <span className="highlight">bank account</span>
        </h2>
        <p>
        <b>Pay anyone, everywhere. Make contactless & secure
         <br/>payments in-stores or online using Paytm UPI or directly 
        from your Bank Account. Plus,send & receive money from anyone.</b>
        </p>

        <div className="store-buttons">
          <a href="https://apps.apple.com" target="_blank" rel="noreferrer">
            <img
              src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757486747/app_store_qhyjsk.avif"
              alt="App Store"
              className="store-btn"
            />
          </a>
          <a href="https://play.google.com" target="_blank" rel="noreferrer">
            <img
              src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757485027/Google_play_hfejcc.avif"
              alt="Google Play"
              className="store-btn"
            />
          </a>
        </div>
      </div>

      <div className="right">
        <img src="https://res.cloudinary.com/dqm1vfeud/image/upload/v1757486607/sendmoney_ohxbnl.avif" alt="Paytm UPI Promo" className="promo-img" />
      </div>
    </div>
  );
}

export default Bankaccount;
