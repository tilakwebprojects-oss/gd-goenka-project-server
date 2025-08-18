"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay } from "swiper";
import "swiper/css";
import Image from "next/image";
import Link from "next/link";
SwiperCore.use([Autoplay]);

const images = [
  {
    src: "/assets/images/admission-page/lab.jpg",
    label: "Library & Study Area",
    description: "State-of-the-art equipment for practical learning",
  },
  {
    src: "/assets/images/admission-page/trainers.jpg",
    label: "Laboratory",
    description: "Industry experts with extensive experience",
  },
  {
    src: "/assets/images/admission-page/Receptions.jpg",
    label: "Receptions",
    description: "Dedicated support staff for student assistance",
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
    description: "Practical experience through real-world applications",
  },
  {
    src: "/assets/images/admission-page/library.jpg",
    label: "Aspiring Healthcare Professional",
    description: "Quiet spaces for focused learning and research",
  },
];

export default function FacilitiesSlider() {
  return (
    <div className="bg_blue py-80 overflow-hidden">
      <div className="facilities-container">
        {/* <div className="container container--xl px-lg-0"> */}
        <div className="row gy-4">
          <div className="col-lg-8 ps-lg-0">
            <div className="facilities-slider" style={{ direction: "rtl" }}>
              <Swiper
                spaceBetween={10}
                modules={[Autoplay]}
                slidesPerView={1}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 8 },
                  576: { slidesPerView: 1, spaceBetween: 10 },
                  768: { slidesPerView: 3, spaceBetween: 10 },
                  1200: { slidesPerView: 2.6, spaceBetween: 10 },
                }}
                //   centeredSlides={true}
                loop={true}
                autoplay={{ delay: 2000 }}
              >
                {images.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="facilities-card">
                      <Image
                        src={item.src}
                        alt="facility"
                        width={423}
                        height={508}
                        className="w-100 object-fit-cover max-h-480 overflow-hidden"
                      />
                      <div className="text-white p-12  position-absolute bottom-0 z-2 left-0 w-100">
                        {item.label}
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="facility-content h-100">
              <div className="d-flex flex-column gap-20 align-items-start justify-content-between h-100">
                <p className="text_highlight fs-20 lg:fs-22  fw-semibold">
                  Facilities
                </p>
                <h2 className="mb-0 wow bounceIn text-white fs-26 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-normal">
                  Power Your
                  <br />
                  <span className="fw-bold">Healthcare Career</span>
                  <br />
                  <span className="fw-semibold">with</span>
                </h2>
                <div>
                  <h1 className="fw-medium text-white fs-56 md:fs-58 lg:fs-64 xl:fs-70 mb-0">
                    90+
                  </h1>
                  <p className="text_highlight mb-0 fs-20 lg:fs-22  fw-medium">
                    Advanced Academies Nationwide
                  </p>
                </div>
                <Link
                  href="/"
                  className="px-40 rounded-4 btn btn-outline-white fw-semibold flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp aos-init aos-animate"
                  prefetch={true}
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
}
