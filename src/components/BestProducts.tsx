"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import ProductCard from "./ProductCard";

export default function BestProducts() {
  return (
    <section className="py-4 text-center">

      {/* Title */}
      <h2 className="best-products-title">
        Best Of Pureastra
      </h2>

      {/* Slider */}
      <div className="mt-4 px-5">

        <Swiper
          slidesPerView={3}
          spaceBetween={20}   
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          modules={[Autoplay, Navigation]}
        >

          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>

          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>

          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>

          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>

           <SwiperSlide>
            <ProductCard />
          </SwiperSlide>

           <SwiperSlide>
            <ProductCard />
          </SwiperSlide>

        </Swiper>

      </div>

      {/* Arrows */}
      <div className="mt-3 d-flex justify-content-center gap-3">

        <button className="arrow-btn prev-btn">
          <i className="fa-solid fa-chevron-left"></i>
        </button>

        <button className="arrow-btn next-btn">
          <i className="fa-solid fa-chevron-right"></i>
        </button>

      </div>

    </section>
  );
}