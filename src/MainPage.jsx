import React, { useState } from "react";
import "./MainPage.css";
import SaleCard from "./SaleCard";
import TodayDealHeader from "./TodayDealHeader";
import BestSellerCard from "./BestSellerCard";
import BrandSearchSection from "./BrandSearchSection";


export default function MainPage() {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    { name: "디지털", sub: ["노트북", "휴대폰", "태블릿", "스마트 태그", "키보드/마우스"] },
    { name: "패션", sub: ["신발", "모자", "가방", "액세서리", "안경/선글라스", "시계"] },
    { name: "뷰티", sub: ["스킨케어", "메이크업", "헤어/바디 케어", "향수", "비타민", "뷰티 전자제품"] },
    { name: "캠핑용품", sub: ["텐트", "의자/테이블", "컵/식기 세트", "랜턴"] },
    { name: "생활·주방", sub: ["전자제품", "주방용품"] },
    { name: "스포츠", sub: ["운동용품", "스포츠 액세서리"] },
  ];

  const handleSubClick = (item) => {
    console.log("Clicked sub:", item);
    alert(item + " clicked!"); 
  };

  const slides = [
    "./photos/poster1.avif",
    "./photos/poster2.webp",
    "./photos/poster3.webp",
  ];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index) => setCurrent(index);

  return (
    <>
    <header className="gmarket-navbar">

      {/* ========== 1st ROW — LOGO / SEARCH / ICONS ========== */}
      <div className="gm-container">

        {/* LOGO */}
        <a href="/" className="gm-logo-overlay">
          <img src="./photos/nomad_logo.png" alt="Logo" className="gm-logo-img" />
          <div className="gm-logo-text-overlay">
            <span className="gm-logo-text-green">omad</span>
            <span className="gm-logo-text-black">Shop</span>
          </div>
        </a>

        {/* SEARCH BAR */}
        <div className="gm-search">
          <form className="gm-search-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              className="gm-search-input"
              placeholder="상품명, 브랜드, 키워드를 입력해 주세요"
            />
            <button className="gm-search-btn">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18.5a7.5 7.5 0 006.15-1.85z" />
              </svg>
            </button>
          </form>
        </div>

        {/* ICONS */}
        <div className="gm-right">
          <div className="gm-icon-group">
            <div className="gm-icon" data-tooltip="로그인 / 회원가입">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15.75 9A3.75 3.75 0 1112 5.25 3.75 3.75 0 0115.75 9z" />
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M4.5 20.25a8.25 8.25 0 1115 0" />
              </svg>
            </div>

            <div className="gm-icon" data-tooltip="찜 리스트">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.015-4.5-4.5-4.5-1.74 0-3.246.99-4 2.475A4.505 4.505 0 008.5 3.75C6.015 3.75 4 5.765 4 8.25c0 7.5 8 11.25 8 11.25s8-3.75 8-11.25z" />
              </svg>
            </div>

            <div className="gm-icon" data-tooltip="장바구니">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m0 0h14m-14 0a2 2 0 104 0m10 0a2 2 0 104 0" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ========== 2nd ROW — CATEGORY + PARTNER LOGOS ========== */}
      <div className="gm-second-row">

        {/* CATEGORY BAR (Left) */}
        <div
          className="gm-category-bar"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => {
            setOpen(false);
            setActiveCategory(null);
          }}
        >
          <button className="gm-category-btn">전체 카테고리</button>

          {open && (
            <div className="gm-category-menu">
              <ul className="gm-main-categories">
                {categories.map((cat, index) => (
                  <li
                    key={index}
                    className="gm-main-item"
                    onMouseEnter={() => setActiveCategory(index)}
                  >
                    {cat.name}
                  </li>
                ))}
              </ul>

              {activeCategory !== null && (
                <ul className="gm-sub-categories">
                  {categories[activeCategory].sub.map((sub, i) => (
                    <li
                      key={i}
                      className="gm-sub-item"
                      onClick={() => handleSubClick(sub)}
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* PARTNER LOGOS + CUSTOMER / LANGUAGE */}
        <div className="gm-partner-right">
          <div className="partner-row">
            <img src="./photos/coupang.png" className="partner-logo" />
            <img src="./photos/oliveyoung.png" className="partner-logo" />
            <img src="./photos/musinsa.png" className="partner-logo" />
            <img src="./photos/gmarket.png" className="partner-logo" />
            <img src="./photos/navershop.png" className="partner-logo" />
          </div>

          <div className="gm-info-texts">
            <span className="info-link">고객센터</span>

            <div className="language-box">
              <span className="info-link">언어</span>
              <div className="lang-dropdown">
                <div className="lang-item">Монгол</div>
                <div className="lang-item">English</div>
                <div className="lang-item">한국어</div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </header>
  


      {/* ===== Slider ===== */}
      <div className="main-slider">
        <div className="slider-wrapper" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((src, i) => (
            <img key={i} src={src} alt={`banner${i + 1}`} className="slider-img" />
          ))}
        </div>
        <button className="slider-btn prev" onClick={prevSlide}>❮</button>
        <button className="slider-btn next" onClick={nextSlide}>❯</button>

        <div className="slider-dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`dot ${current === i ? "active" : ""}`}
              onClick={() => goToSlide(i)}
            ></span>
          ))}
        </div>
      </div>

      {/* ===== Today Sale ===== */}
      <div className="today-sale-section">
        <TodayDealHeader />
        <div className="today-sale-cards">
  <SaleCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" />
  <SaleCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" />
  <SaleCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" />
  <SaleCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" />
</div>

      </div>

  

{/* ===== Best Seller ===== */}
<div className="bestseller-section">
  <h2 className="bestseller-title">베스트셀러 상품</h2>

  <div className="bestseller-grid">
  <BestSellerCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" rank={1} />
  <BestSellerCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" rank={2} />
  <BestSellerCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" rank={3} />
  <BestSellerCard img="./photos/item1.webp" title="아이폰 17 프로 256 GB" price="₩1,790,000" rank={4} />
</div>

</div>

{/* ===== Brand Search Section ===== */}
<BrandSearchSection />


    
<div className="faq-section">
  <h2 className="faq-title">자주 묻는 질문 (FAQ)</h2>

  <div className="faq-grid">
    <div className="faq-item">
      <h3 className="faq-question">한국 전 쇼핑몰 상품 주문 가능한가요?</h3>
      <p className="faq-answer">네, 쿠팡·무신사·올리브영 등 모든 상품 주문 가능합니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">배송은 얼마나 걸리나요?</h3>
      <p className="faq-answer">평균 3~7일 소요됩니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">상담은 어떻게 진행되나요?</h3>
      <p className="faq-answer">카카오톡 또는 메신저로 1:1 실시간 상담 가능합니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">결제 방식은 무엇인가요?</h3>
      <p className="faq-answer">국제 카드 및 현지 결제 모두 지원합니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">배송비는 어떻게 계산되나요?</h3>
      <p className="faq-answer">상품 무게·부피에 따라 자동 계산됩니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">주문한 상품은 어디에서 확인하나요?</h3>
      <p className="faq-answer">마이페이지 → 주문 내역에서 확인 가능합니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">주문 취소 및 변경이 가능한가요?</h3>
      <p className="faq-answer">구매 전 단계에서는 취소·변경 가능합니다.</p>
    </div>

    <div className="faq-item">
      <h3 className="faq-question">분실·파손 시 어떻게 처리되나요?</h3>
      <p className="faq-answer">문제 발생 시 고객센터가 즉시 확인 후 보상해드립니다.</p>
    </div>
  </div>
</div>



<footer className="site-footer">

  <div className="footer-content">

    {/* 1 — Brand Logo + Text */}
    <div className="footer-col">
      <img src="/photos/nomad_logo.png" alt="NomadShop" className="footer-main-logo" />
      <h2>NomadShop</h2>
      <p>한국 상품을 쉽고 빠르게<br />몽골로 배송합니다.</p>
    </div>

    {/* 2 — Contact */}
    <div className="footer-col">
      <h3>Contact</h3>

      <div className="contact-row">
        {/* Phone */}
        <svg width="20" height="20" fill="#333" viewBox="0 0 24 24">
          <path d="M6.6 10.8c1.2 2.3 3.1 4.2 5.4 5.4l1.8-1.8c.3-.3.8-.4 1.2-.3 
          1.3.4 2.7.6 4.1.6.7 0 1.2.5 1.2 1.2V21c0 .7-.5 1.2-1.2 
          1.2C10.3 22.2 1.8 13.7 1.8 3.2 1.8 2.5 2.3 2 3 2h3.1c.7 
          0 1.2.5 1.2 1.2 0 1.4.2 2.8.6 4.1.1.4 0 .9-.3 1.2l-1.8 1.8z"/>
        </svg>
        <span>+82 10-1234-5678</span>
      </div>

      <div className="contact-row">
        {/* Email */}
        <svg width="20" height="20" fill="#333" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-2 .9-2 
          2v12c0 1.1.9 2 2 2h16c1.1 
          0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 
          4-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
        <span>support@nomadshop.com</span>
      </div>

      <div className="contact-row">
        {/* Location */}
        <svg width="20" height="20" fill="#333" viewBox="0 0 24 24">
          <path d="M12 2C8.1 2 5 5.1 5 
          9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 
          9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 
          6.5s2.5 1.1 2.5 2.5S13.4 11.5 12 11.5z"/>
        </svg>
        <span>Seoul, South Korea</span>
      </div>
    </div>

    {/* 3 — Info */}
    <div className="footer-col">
      <h3>Info</h3>
      <p>자주 묻는 질문 (FAQ)</p>
      <p>이용 약관</p>
      <p>개인정보 처리방침</p>
      <p>고객센터 안내</p>
    </div>

    {/* 4 — SNS */}
    <div className="footer-col">
      <h3>Follow Us</h3>
      <div className="footer-sns">

        {/* Facebook */}
        <svg width="26" height="26" fill="#333" className="sns-icon" viewBox="0 0 24 24">
          <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 
          5 3.7 9.1 8.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 
          3.8-3.9 1.1 0 2.2.2 2.2.2v2.4H15c-1.2 0-1.6.8-1.6 
          1.6V12H17l-.5 3h-2.1v7C18.3 21.1 22 17 22 12z"/>
        </svg>

        {/* Instagram */}
        <svg width="26" height="26" fill="#333" className="sns-icon" viewBox="0 0 24 24">
          <path d="M7 2h10c2.8 0 5 2.2 5 
          5v10c0 2.8-2.2 5-5 
          5H7c-2.8 0-5-2.2-5-5V7c0-2.8 
          2.2-5 5-5zm5 5.5A4.5 4.5 0 1 0 
          16.5 12 4.5 4.5 0 0 0 12 
          7.5zm6-2a1 1 0 1 0 1 1 1 
          1 0 0 0-1-1z"/>
        </svg>

      </div>
    </div>

  </div>

  {/* Divider */}
  <div className="footer-divider"></div>

  {/* Bottom Line */}
  <div className="footer-bottom">
    <p>© 2025 NomadShop — All rights reserved.</p>
  </div>

</footer>






    </>
  );
}
