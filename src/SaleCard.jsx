import React, { useState } from "react";
import "./SaleCard.css";

export default function SaleCard({ img, title, price }) {
  const [liked, setLiked] = useState(false);

  const originalPrice = parseInt(price.replace(/[₩,]/g, ""));
  const discountPercent = 15; // 15% хямдрал
  const discountedPrice = Math.round(originalPrice * (1 - discountPercent / 100));

  return (
    <div className="sale-card">
      <div className="sale-img-box">
        <img src={img} alt={title} className="sale-img" />

        {/* ❤️ Like Icon */}
        <div
          className={`sale-icon ${liked ? "liked" : ""}`}
          onClick={() => setLiked(!liked)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.015-4.5-4.5-4.5-1.74 0-3.246.99-4 2.475A4.505 4.505 0 008.5 3.75C6.015 3.75 4 5.765 4 8.25c0 7.5 8 11.25 8 11.25s8-3.75 8-11.25z" />
          </svg>
        </div>
      </div>

      <div className="sale-info">
        <p className="sale-title">{title}</p>

        
          <p className="old-price">₩{originalPrice.toLocaleString()}</p>
      

        <div className="discounted-price-section">
        <span className="discount-percent">-{discountPercent}%</span>
        <span className="discounted-price">₩{discountedPrice.toLocaleString()}</span>
        </div>

      </div>
    </div>
  );
}
