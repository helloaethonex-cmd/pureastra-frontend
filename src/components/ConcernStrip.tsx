"use client";

export default function ConcernStrip() {
  return (
    <section className="shop-concern-strip">
      <div className="scroll-strip">
        <div className="scroll-content">

          <span><i className="fa-solid fa-leaf"></i> Freshly Made</span>
          <span><i className="fa-solid fa-seedling"></i> 100% Natural</span>
          <span><i className="fa-solid fa-flask"></i> No Harsh Chemicals</span>
          <span><i className="fa-solid fa-spa"></i> Organic Ingredients</span>
          <span><i className="fa-solid fa-ban"></i> No Parabens</span>

          {/* repeat for smooth loop */}
          <span><i className="fa-solid fa-leaf"></i> Freshly Made</span>
          <span><i className="fa-solid fa-seedling"></i> 100% Natural</span>
          <span><i className="fa-solid fa-flask"></i> No Harsh Chemicals</span>
          <span><i className="fa-solid fa-spa"></i> Organic Ingredients</span>
          <span><i className="fa-solid fa-ban"></i> No Parabens</span>

        </div>
      </div>
    </section>
  );
}