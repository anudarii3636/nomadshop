import React from "react";
import "./BestSellerCard.css";

export default function BestSellerCard({ img, title, price, rank }) {
  return (
    <div className="best-card">
      <div className="best-img-box">
        <img src={img} alt={title} className="best-img" />

        {/* Ногоон дугуй Rank */}
        {rank && <div className="best-rank-circle">{rank}</div>}
      </div>

      <div className="best-info">
        <p className="best-title">{title}</p>
        <p className="best-price">{price}</p>
      </div>
    </div>
  );
}
