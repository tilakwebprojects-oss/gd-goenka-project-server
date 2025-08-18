"use client";
import React from "react";
import SwiperCore, { Autoplay, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import CenterCard from "./CenterCard";
SwiperCore.use([Autoplay, Navigation]);
import { useEffect, useState } from "react";
import CenterService from "@/services/center";


const OurCenters = () => {
const [centers, setCenters] = useState([]);
  useEffect(() => {
    const fetchCenters = async () => {
      try {
        const response = await CenterService.list();
        const data = response?.data || {};
        setCenters(data);
        // console.log(centers)
        // console.log("Fetched centers data:", data); // <-- Console log for debugging
      } catch (error) {
        console.error("Error fetching centers:", error);
      }
    };

    fetchCenters();
  }, []);
  return (
    <section className="published-section">
        
      <div className="published-header">
        <h4 className="why-us-subheading">OUR CENTERS</h4>
        <h2 className="why-us-heading">
            GD Goenka{" "}
            <span
              className="fw-semibold"
              style={{ color: "#123884", }}
            >
              Healthcare Centers
            </span>
          </h2>
          <p className="why-us-para text-center ">GD Goenka Healthcare is a career-building platform providing healthcare training under the guidance of experts in modern, tech-enabled classrooms and fully equipped labs, collectively offering an upgraded educational infrastructure designed to build established careers in the healthcare industry.</p>

      </div>

      <div className="published-slider-wrapper">
        <button
          className="custom-swiper-prev"
          aria-label="Previous Slide"
        >
          <img src="/assets/images/admission-page/arrow-left.svg" alt="Previous" />
        </button>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            prevEl: ".custom-swiper-prev",
            nextEl: ".custom-swiper-next",
          }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
        //   loop={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {centers.nowOpen && centers.nowOpen.length > 0 ? (
          centers.nowOpen.map((v, idx) => (
            <SwiperSlide key={idx} className="slide" style={{borderRadius: "1.5rem"}}>
              <CenterCard data={v} />
            </SwiperSlide>
          ))
        ) : (<div className="col-12">
          <p>No centers found.</p>
        </div>)}
        </Swiper>

        <button
          className="custom-swiper-next"
          aria-label="Next Slide"
        >
          <img src="/assets/images/admission-page/arrow-right.svg" alt="Next" />
        </button>
      </div>
    </section>
  );
};

export default OurCenters;
