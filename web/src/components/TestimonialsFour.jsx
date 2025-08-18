"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import QuoteIcon from "@/components/icons/QuoteIcon";

const TestimonialsFour = ({ testimonialData }) => {
  useEffect(() => {
    const loadSlick = async () => {
      if (typeof window !== "undefined") {
        const $ = (await import("jquery")).default;
        require("slick-carousel");

        const mainSlider = $(".testimonials__slider");

        if (mainSlider.length) {
          mainSlider.slick({
            slidesToShow: 2,
            slidesToScroll: 1,
            dots: false,
            arrows: false,
            rtl: $("html").attr("dir") === "rtl",
            nextArrow: "#testimonials-next",
            prevArrow: "#testimonials-prev",
            responsive: [
              {
                breakpoint: 1025,
                settings: {
                  slidesToShow: 1,
                }
              }
            ]
          });
        }
      }
    };

    loadSlick();

    return () => {
      if (typeof window !== "undefined") {
        try {
          const cleanup = async () => {
            const $ = (await import("jquery")).default;
            if ($(".testimonials__slider").length) {
              $(".testimonials__slider").slick("unslick");
            }
          };
          cleanup();
        } catch (error) {
          console.warn("Error during slider cleanup:", error);
        }
      }
    };
  }, []);

  return (
    <section className="testimonials py-80 position-relative z-1 overflow-hidden">
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape six animation-scalation"
      />
      <img
        src="assets/images/shapes/shape3.png"
        alt=""
        className="shape four animation-rotation"
      />
      <div className="container">
        <div className="row gy-4 align-items-end mb-40">
          <div className="col-lg-6">
            <div className="testimonials__content">
              <div className="section-heading style-left mb-0">
                <div className="flex-align justify-content-center justify-content-md-start gap-8 mb-10 wow bounceInDown">
                  <p className="text_highlight mb-0 fs-20 lg:fs-22  fw-semibold text-center text-md-start">Testimonials</p>
                </div>
                <h2 className="mb-0 wow bounceIn text_heading fs-26 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-semibold text-center text-md-start">Voices of Achievers!</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="testimonials__btn d-flex flex- flex-md-row gap-16 align-items-md-center justify-content-md-end  justify-content-center">
              <Link href="/testimonial" className={"px-14 rounded-4 btn bg_blue px-4 py-12 fw-semibold   flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp fs-14 md:fs-16"}>
                Students
              </Link>
              <Link href="/testimonial" className={"px-14 rounded-4 btn bg_blue px-4 py-12 fw-semibold   flex-align d-inline-flex gap-8 hover_bg_highlight wow bounceInUp fs-14 md:fs-16"}>
                Franchisee Partners
              </Link>
            </div>
          </div>
        </div>
        <div className="row gy-5">
          <div className="col-lg-12">
            <div className="testimonials__slider">
              {testimonialData?.map((testimonial, idx) => (
                <div key={idx} className="testimonials-item testimonials-itemFour">
                  <div className="d-flex gap-18 mb-4 flex-column flex-md-row h-100">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={237}
                      height={303}
                      className="rounded-4  object-fit-cover mx-lg-0 mx-auto"
                    />
                    <div className="d-flex flex-column-reverse flex-md-column gap-20 justify-content-between h-lg-100">
                      <p className="text-neutral-700 text-line-6 fs-14 sm:fs-14 md:fs-16" data-aos="fade-left" data-aos-duration={1200}>
                        "{testimonial.message}"
                      </p>
                      <div className="d-flex align-items-center gap-10 justify-content-md-start justify-content-center">
                        <QuoteIcon />
                        <div>
                          <h4 className="mb-1 fs-16 sm:fs-20 md:fs-22 text_highlight">{testimonial.name}</h4>
                          <span className="fs-14 sm:fs-18 md:fs-20 text_heading fw-semibold">{testimonial.designation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsFour;