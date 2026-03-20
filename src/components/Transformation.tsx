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

              {/* BEFORE CARD */}
              <div className="card-box">
                <img src={item.before} alt="before" />
                <p className="label">Dull Skin</p>
              </div>

              {/* CENTER ARROW */}
              <div className="arrow">
                <i className="fa-solid fa-arrow-right"></i>
              </div>

              {/* AFTER CARD */}
              <div className="card-box">
                <img src={item.after} alt="after" />
                <p className="label">Radiant Skin</p>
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