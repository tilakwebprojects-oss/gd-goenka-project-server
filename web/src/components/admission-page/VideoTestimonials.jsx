"use client";
import React, { useRef, useEffect } from "react";
import SwiperCore, { Autoplay, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

SwiperCore.use([Autoplay, Navigation]);

const testimonials = [
  { id: 1, videoUrl: "/assets/testimonial-naresh.mp4" , thumbnail:"" },
  { id: 2, videoUrl: "/assets/testimonial-shiza.mp4" , thumbnail:"" },
  { id: 3, videoUrl: "/assets/testimonial-tanisha.mp4" , thumbnail:"/assets/images/admission-page/Testimonial-3.jpg" },
  { id: 4, videoUrl: "/assets/testimonial-kusum.mp4" , thumbnail:"/assets/images/admission-page/Testimonial-1 (2).jpg" },
];

export default function VideoTestimonials() {
  const swiperRef = useRef(null);

 useEffect(() => {
  const videos = document.querySelectorAll("video");

  const handlePlay = (e) => {
    // Pause all other videos
    videos.forEach((video) => {
      if (video !== e.target && !video.paused) {
        video.pause();
      }
    });

    // Stop Swiper autoplay
    swiperRef.current?.swiper?.autoplay?.stop();
  };

  const handleEnded = () => {
    // Resume Swiper autoplay
    swiperRef.current?.swiper?.autoplay?.start();
  };

  videos.forEach((video) => {
    video.addEventListener("play", handlePlay);
    video.addEventListener("ended", handleEnded);
  });

  // Cleanup
  return () => {
    videos.forEach((video) => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("ended", handleEnded);
    });
  };
}, []);


  return (
    <section className="published-section">
      <div className="published-header">
        <h4 className="why-us-subheading">TESTIMONIALS</h4>
        <h2 className="why-us-heading">
          GD Goenka{" "}
          <span className="fw-semibold" style={{ color: "#123884" }}>
            Student Voices
          </span>
        </h2>
        <p className="why-us-para text-center">
          Hear directly from our students about how GD Goenka Healthcare helped
          shape their careers in the healthcare industry.
        </p>
      </div>

      <div className="published-slider-wrapper">
        <button className="custom-swiper-prev" aria-label="Previous Slide">
          <img
            src="/assets/images/admission-page/arrow-left.svg"
            alt="Previous"
          />
        </button>

        <Swiper
          ref={swiperRef}
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            prevEl: ".custom-swiper-prev",
            nextEl: ".custom-swiper-next",
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide
              key={item.id}
              className="slide"
              style={{ borderRadius: "1.5rem" }}
            >
              <video
                src={item.videoUrl}
                className="w-100 border rounded-12"
                controls
               poster={item.thumbnail}
                onContextMenu={(e) => e.preventDefault()}
                controlsList="nodownload noremoteplayback noplaybackrate"
                disablePictureInPicture
                style={{ maxHeight: "386px" }}
              ></video>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className="custom-swiper-next" aria-label="Next Slide">
          <img
            src="/assets/images/admission-page/arrow-right.svg"
            alt="Next"
          />
        </button>
      </div>
    </section>
  );
}
