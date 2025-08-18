"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";

const testimonials = [
  {
    name: "Manisha Sharma",
    role: "Marketing Manager",
    image: "/assets/images/landing-page/testimonial1.jpg",
    text: `Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a Thoughtful Interiors, Beautiful Results. specimen book. Lorem Ipsum has been the industry's standard dummy when an unknown printer took a galley of  Thoughtful Interiors, Beautiful Results. `,
  },
  {
    name: "Saumya Sharma",
    role: "Project Associate",
    image: "/assets/images/landing-page/testimonial1.jpg",
    text: `Lorem ipsum has been the industry's standard dummy text ever since the 1500s,
      when an unknown printer took a galley of type and scrambled it to make a
      thoughtful interiors, beautiful results.`,
  },
  // Add more testimonial objects here
];

const TestimonialSlider = ({testimonialData}) => {
  const swiperRef = useRef(null);
  console.log(testimonialData , "sdajbvjadv")

  return (
    <div className="container text-center my-50">
      <h2 className="main-heading">
        Transforming Dreams into Degrees –{" "}
        <span className="bold-orange">Student Testimonials</span>
      </h2>
      {/* <p className="text-muted mt-3 mx-auto">
        Lorem ipsum is simply dummy text of the printing and typesetting
        industry. Lorem ipsum has been the industry's standard dummy text ever
        since the 1500s...
      </p> */}

      <Swiper
        modules={[Navigation]}
        loop
        spaceBetween={50}
        slidesPerView={1}
        className="testimonial-swiper mt-5"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {testimonialData?.map((t, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-container">
              <div className="testimonial-image-container">
                <button
                  type="button"
                  className="previous-button"
                  style={{
                    
                  }}
                  aria-label="Previous"
                  onClick={() => swiperRef.current?.slidePrev()}
                >
                  <ChevronLeft size={20} className=" text-black" />
                </button>
                <div
                  className=""
                  style={{
                  }}
                >
                  <Image
                    src={t?.image || "/"}
                    alt={t.name}
                    width={400}
                    height={300}
                    className="img-fluid"
                    style={{
                    }}
                  />
                  <div className=""></div>
                </div>
                <button
                  type="button"
                  className="next-button"
                  style={{

                  }}
                  aria-label="Next"
                  onClick={() => swiperRef.current?.slideNext()}
                >
                  <ChevronRight size={20} className=" text-black" />
                </button>
              </div>
              <div className="testimonial-text-container"> 
                <div className="comma-container" style={{ position: "relative" }}>
                  <img
                    src="/assets/images/landing-page/comma.svg"
                    alt="comma"
                    style={{
                      position: "absolute",
                      top: "-1rem",
                      right: 0,
                      width: "24px",
                      height: "24px",
                      zIndex: 2,
                      
                    }}
                  />
                  <p className="testimonial-text">{t?.message}</p>
                </div>
                <div className="mt-10">
                  <p className="testimonial-name">{t?.name}</p>
                  <p className="">{t?.designation}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialSlider;
