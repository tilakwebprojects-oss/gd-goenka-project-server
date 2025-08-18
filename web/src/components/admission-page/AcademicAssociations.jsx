"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay } from "swiper";
import "swiper/css";
SwiperCore.use([Autoplay]);

const logos = [
   "/assets/images/thumbs/replaced-logo.png",
  "/assets/images/thumbs/mangliyatan-logo.jpeg",
  // "assets/images/thumbs/nsdc.jpg",
  "/assets/images/thumbs/IOA.jpg",
  "/assets/images/thumbs/ima.jpg",
  "/assets/images/thumbs/GD-Goenka-University.jpg"
];

const stats = [
  {
    icon: "/assets/images/admission-page/industry.svg",
    value: "30+",
    label: "Industry Experience",
  },
  {
    icon: "/assets/images/admission-page/academy.svg",
    value: "80+",
    label: "Academies PAN India",
  },
  {
    icon: "/assets/images/admission-page/placement.svg",
    value: "99%",
    label: "Placement Support",
  },
  {
    icon: "/assets/images/admission-page/legacy.png",
    value: "200+",
    label: "Industry Collaborations",
  },
];

const AcademicStats = () => {
  return (
    <section className="academic-stats overflow-hidden">
      {/* Left: Logos */}
      <div className="left">
        <h2>Academic Association</h2>
        <div className="logos">
          {logos.map((src, idx) => (
            <div key={idx} className="logo-item " id={`logo-${idx}`}>
              <Image src={src} alt="Logo" width={240} height={80} />
            </div>
          ))}
        </div>
      </div>
<div className="placement-divider"></div>
      {/* Right: Swiper */}
      <div className="right">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000 }}
        //   loop={true}
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.7 },
          }}
        >
          {stats.map((stat, idx) => (
            <SwiperSlide key={idx}>
              <div className="stat-card">
                <img src={stat.icon} alt="Icon" className="icon" />
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default AcademicStats;
