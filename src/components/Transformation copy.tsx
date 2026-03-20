"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper/modules";

export default function Transformation() {
  const data = [
    {
      before: "/img/before1.png",
      after: "/img/after1.png",
    },
    {
      before: "/img/before1.png",
      after: "/img/after1.png",
    },
    {
      before: "/img/before1.png",
      after: "/img/after1.png",
    },
    {
      before: "/img/before1.png",
      after: "/img/after1.png",
    },
    {
      before: "/img/before1.png",
      after: "/img/after1.png",
    },
    
  ];

    return (
    <section className="transformation-section">
      <h2 className="transformation-title">
        Visible Transformation with Pureastra
      </h2>

      <Swiper
        slidesPerView={3}
        centeredSlides={true}
        spaceBetween={40}
        loop={true}
        navigation={{
          nextEl: ".trans-next",
          prevEl: ".trans-prev",
        }}
        modules={[Navigation]}
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="transform-card">

              {/* LEFT IMAGE */}
              <div className="img-half">
                <img src={item.before} alt="before" />
              </div>

              {/* RIGHT IMAGE */}
              <div className="img-half">
                <img src={item.after} alt="after" />
              </div>

              {/* CENTER ARROW */}
              <div className="arrow">
                <i className="fa-solid fa-arrow-right"></i>
              </div>

              {/* BOTTOM TEXT */}
              <div className="bottom-label">
                <span>Dull Skin</span>
                <span>Radient Skin</span>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* NAV */}
      <button className="trans-btn trans-prev">
        <i className="fa-solid fa-chevron-left"></i>
      </button>

      <button className="trans-btn trans-next">
        <i className="fa-solid fa-chevron-right"></i>
      </button>

      <p className="trans-subtitle">
        Brighter skin in just 2 weeks
      </p>
    </section>
  );
}