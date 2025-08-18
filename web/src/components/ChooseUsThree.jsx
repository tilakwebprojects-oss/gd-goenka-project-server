"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ModalVideo from "react-modal-video";

const ChooseUsOne = () => {
  const [isOpen, setIsOpen] = useState(false);
  const list = [
    {
      title: "30+ Years of Educational Excellence",
      icon: "/assets/images/with-us/icon1.png",
      delay: 200,
    },
    {
      title: "Student-Friendly Financing",
      icon: "/assets/images/with-us/icon4.png",
      delay: 400,
    },
    {
      title: "High-Volume Business Model",
      icon: "/assets/images/with-us/icon2.png",
      delay: 500,
    },
    {
      title: "80+ Branches Nationwide",
      icon: "/assets/images/with-us/icon5.png",
      delay: 500,
    },
    {
      title: "End-to-End Franchise Support",
      icon: "/assets/images/with-us/icon3.png",
      delay: 500,
    },
    {
      title: "Premier Healthcare Education Provider",
      icon: "/assets/images/with-us/icon6.png",
      delay: 500,
    },
  ];
  return (
    <section className="choose-us py-80 position-relative z-1 mash-bg-main mash-bg-main-two overflow-hidden">
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape one animation-scalation"
      />
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape six animation-scalation"
      />
      <div className="container container--md">
        <div className="row gy-4 align-items-center">
          <div className="col-xl-7">
            <div className="choose-us__content">
              <div className="mb-40">
                <div className="flex-align gap-8 mb-16 wow bounceInDown">
                  <p className="text_highlight mb-0 fs-20 lg:fs-22  fw-medium">
                    Why <span className="fw-bold">Partner</span> With Us
                  </p>
                </div>
                <h2 className="mb-24 wow bounceIn text_heading sm:fs-33 md:fs-35 xl:fs-36 xxl:fs-40 fw-medium">
                  Join our{" "}
                  <span className="fw-bold text_highlight">franchise</span>{" "}
                  <br /> opportunity to unlock{" "}
                  <span className="fw-bold">entrepreneurial</span> success.
                </h2>
                <p className="text-line-2 text_body wow bounceInUp">
                  Welcome to GD Goenka Healthcare where we empower future
                  healthcare professional with quality education industry
                  expertise and career opportunities.
                </p>
              </div>
              <ul className="grid-col-2">
                {list.map((item, index) => (
                  <li
                    key={index}
                    className="flex-align gap-12 mb-16"
                    data-aos="fade-up-left"
                    data-aos-duration={item.delay}
                  >
                    <Image src={item.icon} alt="" width={24} height={24} />
                    <span className="flex-grow-1 text_heading fs-14 lg:fs-14 fs-semibold-title ">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-xl-5">
            <div className="choose-us__thumbs position-relative">
              <div
                className="animation-video position-relative"
                data-aos="zoom-in"
              >
                <Image
                  src="/assets/images/thumbs/Testimonial-4.jpg"
                  alt="Franchisee"
                  data-tilt=""
                  width={546}
                  height={442}
                />
                <span
                  onClick={() => setIsOpen(true)}
                  className="play-button w-48 h-48 flex-center bg_highlight text-white rounded-circle text-xl position-absolute top-50 start-50 translate-middle"
                >
                  <i className="ph-fill ph-play" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="HWqzFK8acvg"
        onClose={() => setIsOpen(false)}
        allowFullScreen
      />
    </section>
  );
};

export default ChooseUsOne;
