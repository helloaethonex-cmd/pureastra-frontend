"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
  {
    name: "Victoria Linton",
    text: "Omg! I totally love it. I can see the results in just 7 days",
    image: "/img/user1.png",
  },
  {
    name: "Emma Watson",
    text: "My skin feels so fresh and glowing after using this!",
    image: "/img/user1.png",
  },
  {
    name: "Sophia Lee",
    text: "Amazing results in just a week. Highly recommend!",
    image: "/img/user1.png",
  },
  {
    name: "Olivia Brown",
    text: "Best skincare product I’ve ever used. Totally worth it.",
    image: "/img/user1.png",
  },
  {
    name: "Ava Johnson",
    text: "My skin looks brighter and healthier than ever!",
    image: "/img/user1.png",
  },
];

export default function Testimonial() {
  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">
        Trusted by Skin, Loved by You
      </h2>

      <Swiper
  slidesPerView={3}
  centeredSlides={true}
  centeredSlidesBounds={true}
  loop={true}
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  spaceBetween={20}
  navigation
  modules={[ Autoplay]}
  breakpoints={{
    0: { slidesPerView: 1 },
    576: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 3 },
  }}

      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-card">

              {/* Quote Icon */}
              <div className="quote">
                <i className="fa-solid fa-quote-right"></i>
              </div>

              {/* Content */}
              <div className="card-content">
                <img src={item.image} className="user-img" />

                <div>
                  <h5>{item.name}</h5>
                  <div className="stars">★★★★★</div>
                  <p>{item.text}</p>
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}