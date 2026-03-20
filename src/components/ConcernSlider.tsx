"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";

export default function ConcernSlider() {
  return (
    <Swiper
      slidesPerView={1}
      loop={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
      className="concern-swiper"
    >
      <SwiperSlide>
        <img src="/img/banner-1.png" alt="banner1" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/img/banner-2.png" alt="banner2" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/img/banner-3.png" alt="banner3" />
      </SwiperSlide>
    </Swiper>
  );
}