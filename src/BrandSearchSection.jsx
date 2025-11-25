import React from "react";
import "./BrandSearchSection.css";

const brands = [
  { name: "Samsung", img: "./photos/samsung.png", top: "10%", left: "20%" },
  { name: "Apple", img: "./photos/apple.png", top: "5%", left: "65%" },
  { name: "LG", img: "./photos/lg.png", top: "30%", left: "75%" },
  { name: "Nike", img: "./photos/nike.png", top: "25%", left: "10%" },
  { name: "Adidas", img: "./photos/adidas.svg", top: "60%", left: "15%" },
  { name: "Laneige", img: "./photos/laneige.png", top: "70%", left: "70%" },
  { name: "Cuckoo", img: "./photos/cuckoo.png", top: "45%", left: "5%" },
  { name: "FILA", img: "./photos/fila.png", top: "15%", left: "40%" },
  { name: "Kovea", img: "./photos/kovea.png", top: "55%", left: "55%" },
  { name: "Clio", img: "./photos/clio.svg", top: "40%", left: "80%" },
  { name: "Cuchen", img: "./photos/cuchen.png", top: "40%", left: "80%", size: "200px" },
  { name: "Dell", img: "./photos/dell.png", top: "40%", left: "80%", size: "160px" },
];



export default function BrandSearchSection() {
  return (
<div className="brand-wrapper">
  <h2 className="brand-title">우리 사이트에서 구매 가능한 브랜드</h2>

  <div className="brand-center-wrapper">
    <div className="brand-center-number">100+</div>

    {/* logo circles */}
    <div className="brand-logo-ring">
      {brands.map((b, i) => (
        <div key={i} className="brand-item">
          <img src={b.img} alt={b.name} style={{ width: b.size, height: b.size }} />

        </div>
      ))}
    </div>
  </div>
</div>



  );
}
