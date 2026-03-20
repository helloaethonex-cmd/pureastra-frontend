"use client";

import Image from "next/image";

export default function ProductCard({ active }: { active?: boolean }) {
  return (
    <div className={`product-card ${active ? "active" : ""}`}>

      {/* Image */}
      <Image
        src="/img/Facewash.jpeg"
        alt="product"
        width={260}
        height={320}
        className="product-img"
      />

      
      {/* ICONS */}
      <div className="icon-wrapper">
        <i className="fa-solid fa-cart-shopping cart-icon"></i>
        <i className="fa-regular fa-heart heart-icon-hover"></i>
      </div>

      {/* NORMAL DETAILS */}
      <div className={`product-details ${active ? "show" : ""}`}>
        <h5 className="product-card-title">Vitamin C Face wash</h5>

        <p className="product-card-details">
          The first step in a skincare routine, cleansing or washing your face, helps eliminate excess oil, dirt, and lethargy.Pureastra Vitamin C Face Wash with Vitamin C and Turmeric's goodness has brightening properties to give your skin a natural glow. 
        </p>

        {/* <div className="d-flex justify-content-between"> */}
        <div className="product-bottom d-flex justify-content-between">
          <span>100ml</span>
          <span>₹590</span>
        </div>
      </div>

      {/* HOVER GLASS EFFECT */}
      <div className="hover-glass">
        <h4>Vitamin C Face wash</h4>

        <div className="glass-tags">
          <span>Brighten Skin</span>
          <span>Promote Even Skin Tone</span>
          <span>Fights Free Radical Damage</span>
          <span>Made Safe Cerified</span>
        </div>
      </div>

    </div>
  );
}