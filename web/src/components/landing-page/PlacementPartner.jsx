"use client";
import React from "react";
import Slider from "react-slick";


const partnerImages = [
  "assets/images/partners/core-diagnostics.jpg",
  "assets/images/partners/fortis.jpg",
  "assets/images/partners/hindustan_wellness_logo.jpg",
  "assets/images/partners/medanta - Copy - Copy.jpg",
  "assets/images/partners/arogya.jpg",
  "assets/images/partners/I3p367-B_400x400.jpg",
  "assets/images/partners/images (1).png",
  "assets/images/partners/images (2).jpg",
  "assets/images/partners/images (2).png",
  "assets/images/partners/images.png",
  "assets/images/partners/JeevanJyotHospital.jpg",
  "assets/images/partners/Jeewan Hospital.jpg",
  "assets/images/partners/logo-BLK-Hospital.jpg",
  "assets/images/partners/Lotus superspeciality hospital Agra.png",
  "assets/images/partners/ManasHospital.jpg",
  "assets/images/partners/mgs.jpg",
  "assets/images/partners/Navin Hospital.jpg",
  "assets/images/partners/nest-hospital - Copy - Copy.png",
  "assets/images/partners/Nestiva Hospital - Copy - Copy.jpg",
  "assets/images/partners/oscar-hospital - Copy - Copy.png",
  "assets/images/partners/QRG-Hospital-Faridabad-logo - Copy - Copy.png",
  "assets/images/partners/radix.jpg",
  "assets/images/partners/SAHARA-LOGO.png",
  "assets/images/partners/shanti-mukand - Copy - Copy.jpg",
  "assets/images/partners/Shantived-Hospital-Agra - Copy - Copy.png",
  "assets/images/partners/shriramsingh.jpg",
  "assets/images/partners/ShukuntlaHospital - Copy - Copy.jpg",
  "assets/images/partners/slm - Copy - Copy.jpg",
  "assets/images/partners/smshospital - Copy.jpg",
  "assets/images/partners/SSB Hospital Faidabad.png",
  "assets/images/partners/SurbhiHospital - Copy - Copy.jpg",
  "assets/images/partners/TarakHospital.jpg",
  "assets/images/partners/TyagNursingHome - Copy - Copy.jpg",
  "assets/images/partners/7-med-logo.png",
  "assets/images/partners/Aarvy-Hospital-Logo.png",
  "assets/images/partners/Bansal Hospital.jpg",
  "assets/images/partners/bansal-health-square-and-ivf-centre.png",
  "assets/images/partners/blessings-hospital.png",
  "assets/images/partners/C15Diagnostic.jpg",
  "assets/images/partners/CDasHospital.jpg",
  "assets/images/partners/centralhospital.jpg",
  "assets/images/partners/ChandralakmiHospital.jpg",
 
  "assets/images/partners/gandhihospital.jpg",
  "assets/images/partners/gd.png"
];
const PlacementPartner = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className="bg-light text-center placement-partner-section">
      <div className="container">
        <h2 className="main-heading">
          Empowering Careers Through{" "}
          <span className="bold-orange">Strong Placement</span>
          <br />
          Partnerships
        </h2>

        <div className="mt-48 px-4">
          <Slider {...settings}>
            {partnerImages.map((img, idx) => (
              <div key={idx} className="partner-slider-img">
                <img
                className=""
                  src={img}// Replace with your actual image path
                  alt={`Logo ${idx + 1}`}
                  style={{
                    maxHeight: "80px",
                    margin: "auto",
                     mixBlendMode: "multiply"
                  }}
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default PlacementPartner;
