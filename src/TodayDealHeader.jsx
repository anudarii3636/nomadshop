import React from "react";
import "./TodayDealHeader.css";

export default function TodayDealHeader() {
  return (
    <div className="todaydeal-header">
      <div className="todaydeal-inner">
        <span className="todaydeal-title">오늘의 할인</span>
        <button className="todaydeal-more">전체보기 →</button>
      </div>
    </div>
  );
}
