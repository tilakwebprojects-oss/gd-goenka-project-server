"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "./AboutSlider.scss";

const AboutSlider = () => {
  const sliderRef = useRef(null);

  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    speed: 900,
    dots: false,
    pauseOnHover: true,
    arrows: false,
    draggable: true,
    infinite: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          arrows: false,
        // fade: true,

        },
      },
    ],
  };

  // Sample slides data - you can replace this with dynamic data
  const slides = [
    {
      id: 1,
      title: "GD Goenka",
      subtitle: "Healthcare",
      description:
        "GD Goenka Healthcare empowers youth with industry-ready skills, transforming them into competent Allied healthcare professionals across India.",
      image: "/assets/images/about-slider/gd-goenka-1.jpg",
    },
    {
      id: 2,
      title: "GD Goenka",
      subtitle: "Toddler House ",
      description:
        " GD Goenka Toddler House nurtures young minds with love, care, creativity and world-class early education.",
      image: "/assets/images/about-slider/gd-goenka-7.jpg",
    },
    {
      id: 3,
      title: "GD Goenka",
      subtitle: "La Petite Montessori Preschool",
      description:
        "GD Goenka La Petite blends love, learning and Montessori values to spark confident, compassionate young individuals.",
      image: "/assets/images/about-slider/gd-goenka-9.jpg",
    },
    {
      id: 4,
      title: "GD Goenka",
      subtitle: "Public School",
      description:
        "GD Goenka Public School shapes young minds through quality education, comprehensive development and strong foundational values.",
      image: "/assets/images/about-slider/gd-goenka-3.png",
    },
    {
      id: 5,
      title: "GD Goenka",
      subtitle: "World School",
      description:
        " GD Goenka World School offers world-class education with global standards, fostering excellence, innovation and holistic growth.",
      image: "/assets/images/about-slider/gd-goenka-5.jpg",
    },
    {
      id: 6,
      title: "GD Goenka",
      subtitle: "High School",
      description:
        "GD Goenka High School crafts young minds through academic excellence, creative learning, core values, and holistic growth.",
      image: "/assets/images/about-slider/gd-goenka-2.jpg",
    },
    {
      id: 7,
      title: "GD Goenka",
      subtitle: "University",
      description:
        "GD Goenka University is a dynamic education hub providing real-world exposure and global learning opportunities.",
      image: "/assets/images/about-slider/gd-goenka-4.jpeg",
    },
    {
      id: 8,
      title: "GD Goenka",
      subtitle: "Tourism Corporation Limited",
      description:
        " GD Goenka Tourism Corporation Limited offers premium travel solutions, hospitality services, and curated tour experiences worldwide.",
      image: "/assets/images/about-slider/gd-goenka-8.jpg",
    },
  ];

  return (
    <section className="pt-80 position-relative z-1 bg_highlight overflow-hidden about-slider-wrapper">
      <Image
        src="/assets/images/about/gd-icon.svg"
        alt="gd-icon"
        width={200}
        height={200}
        className="position-absolute z-1 d-none d-lg-block about-slider-icon"
      />
      <div className="">
        <Slider ref={sliderRef} {...settings} className="about-slider">
          {slides.map((slide) => (
            <div key={slide.id}>
              <div className="row gx-0 position-relative slider-top">
                <div className="about-card order-2 order-xl-1 about-card-wrapper">
                  <div className=" bg-white p-lg-30 rounded-5 px-lg-5">
                    <div className="d-flex flex-column justify-content-between">
                      <div className="flex-align gap-8 mb-16 wow bounceInDown justify-content-center justify-content-md-start text-center text-md-start">
                        <p className="text_highlight mb-0 fs-20 lg:fs-22 fw-medium">
                          {slide.title}
                        </p>
                      </div>
                      <h2 className="mb-20 wow bounceIn text_heading fs-24 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-semibold text-center text-md-start">
                        {slide.subtitle}
                        {/* <span className="d-block">{slide.subtitle}</span> */}
                      </h2>
                      <p className="fs-14 md:fs-16 text_body wow bounceInUp fw-medium text-center text-md-start about-slider-desc">
                        {slide.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex-align gap-16 position-absolutes justify-content-center about-slider-arrows pt-20">
                    <button
                      type="button"
                      id="about-prev"
                      onClick={() => sliderRef.current.slickPrev()}
                      className="slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-32 h-32"
                    >
                      <i className="ph ph-caret-left text-white" />
                    </button>
                    <button
                      type="button"
                      id="about-next"
                      onClick={() => sliderRef.current.slickNext()}
                      className="slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-32 h-32"
                    >
                      <i className="ph ph-caret-right text-white" />
                    </button>
                  </div>
                </div>

                <div className="col-xl-8 order-1 order-xl-2 offset-xl-4">
                  <div className="position-relative about-slider-img">
                    <Image
                      src={slide.image}
                      alt="centers"
                      priority={false}
                      width={924}
                      height={593}
                      className=" slider-image-style"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default AboutSlider;
