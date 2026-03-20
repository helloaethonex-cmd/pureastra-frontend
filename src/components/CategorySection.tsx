"use client";

import ProductCard from "./ProductCard";

export default function CategorySection() {
  return (
    <section className="category-section">

      {/* TITLE */}
      <h2 className="category-title">Shop By Category</h2>

      {/* CATEGORY PILLS */}
      <div className="category-tabs">
        <button className="tab active">Face Care</button>
        <button className="tab">Body Care</button>
        <button className="tab">Hair Care</button>
      </div>

      {/* VIEW ALL */}
      <div className="view-all">
        <span>View all &gt;</span>
      </div>

      {/* PRODUCT GRID */}
      <div className="category-grid">

        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />

      </div>

    </section>
  );
}