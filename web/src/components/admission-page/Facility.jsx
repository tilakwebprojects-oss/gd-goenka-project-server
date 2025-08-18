"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay } from "swiper";
import "swiper/css";
import Image from "next/image";
SwiperCore.use([Autoplay]);

const images = [
  {
    src: "/assets/images/admission-page/lab.jpg",
    label: "Well-Equipped Labs",
    description:
      "State-of-the-art equipment for practical learning",
  },
  {
    src: "/assets/images/admission-page/trainers.jpg",
    label: "Top-Tier Trainers",
    description:
      "Industry experts with extensive experience",
  },
  {
    src: "/assets/images/admission-page/Receptions.jpg",
    label: "Receptions",
    description:
      "Dedicated support staff for student assistance",
  },
  {
    src: "/assets/images/admission-page/classrooms.jpg",
    label: "Modern Classrooms",
    description:
      "Contemporary learning spaces with latest technology, with AC Classrooms",
  },
  {
    src: "/assets/images/admission-page/training.jpg",
    label: "Hands-on Training",
    description:
      "Practical experience through real-world applications",
  },
  {
    src: "/assets/images/admission-page/library.jpg",
    label: "Library & Study Area",
    description:
      "Quiet spaces for focused learning and research",
  },
];

export default function FacilitySlider() {
  return (
    <div className="facility-container">
      <div className="facility-slider" style={{ direction: "rtl" }}>
        <Swiper
          spaceBetween={10}
          modules={[Autoplay]}
          slidesPerView={1}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 15 },
            576: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1200: { slidesPerView: 2.5, spaceBetween: 20 },
          }}
          //   centeredSlides={true}
          loop={true}
          autoplay={{ delay: 3000 }}
        >
          {images.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="facility-card">
                {/* <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(360deg, #000000 0%, rgba(102, 102, 102, 0) 100%)",
                    backgroundBlendMode: "multiply",
                    pointerEvents: "none",
                    borderRadius: "inherit",
                    zIndex: 2,
                  }}
                ></div> */}
                <Image src={item.src} alt="facility" width={423} height={508} />
                 <div className="text-white p-3 d-flex flex-column align-items-end text-content">
                <h4 className="label shadow-sm">{item.label}</h4>
                <p className="mb-0 small text-start text-white shadow-sm">{item.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="facility-content">
        <div>
          <p className="section-title">OUR FACILITIES</p>
          <h2>
            GD Goenka
            <br />
            <span className="facility-highlight">Healthcare Facilities</span>
          </h2>
        </div>
        <div className="facility-stats">
          <h1 className=" fw-bold">80+</h1>
          <p>Academies Presence Across India</p>
        </div>
      </div>
    </div>
  );
}
