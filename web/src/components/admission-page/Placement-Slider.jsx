'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Autoplay } from "swiper";
import 'swiper/css';
import Image from 'next/image';
SwiperCore.use([Autoplay]);

const logos = [
  "/assets/images/partners/core-diagnostics.jpg",
  "/assets/images/partners/fortis.jpg",
  "/assets/images/partners/hindustan_wellness_logo.jpg",
  "/assets/images/partners/medanta - Copy - Copy.jpg",
  "/assets/images/partners/arogya.jpg",
  "/assets/images/partners/I3p367-B_400x400.jpg",
  "/assets/images/partners/images (1).png",
  "/assets/images/partners/images (2).jpg",
  "/assets/images/partners/images (2).png",
  "/assets/images/partners/images.png",
  "/assets/images/partners/JeevanJyotHospital.jpg",
  "/assets/images/partners/Jeewan Hospital.jpg",
  "/assets/images/partners/logo-BLK-Hospital.jpg",
  "/assets/images/partners/Lotus superspeciality hospital Agra.png",
  "/assets/images/partners/ManasHospital.jpg",
  "/assets/images/partners/mgs.jpg",
  "/assets/images/partners/Navin Hospital.jpg",
  "/assets/images/partners/nest-hospital - Copy - Copy.png",
  "/assets/images/partners/Nestiva Hospital - Copy - Copy.jpg",
  "/assets/images/partners/oscar-hospital - Copy - Copy.png",
  "/assets/images/partners/QRG-Hospital-Faridabad-logo - Copy - Copy.png",
  "/assets/images/partners/radix.jpg",
  "/assets/images/partners/SAHARA-LOGO.png",
  "/assets/images/partners/shanti-mukand - Copy - Copy.jpg",
  "/assets/images/partners/Shantived-Hospital-Agra - Copy - Copy.png",
  "/assets/images/partners/shriramsingh.jpg",
  "/assets/images/partners/ShukuntlaHospital - Copy - Copy.jpg",
  "/assets/images/partners/slm - Copy - Copy.jpg",
  "/assets/images/partners/smshospital - Copy.jpg",
  "/assets/images/partners/SSB Hospital Faidabad.png",
  "/assets/images/partners/SurbhiHospital - Copy - Copy.jpg",
  "/assets/images/partners/TarakHospital.jpg",
  "/assets/images/partners/TyagNursingHome - Copy - Copy.jpg",
  "/assets/images/partners/7-med-logo.png",
  "/assets/images/partners/Aarvy-Hospital-Logo.png",
  "/assets/images/partners/Bansal Hospital.jpg",
  "/assets/images/partners/bansal-health-square-and-ivf-centre.png",
  "/assets/images/partners/CDasHospital.jpg",
  "/assets/images/partners/centralhospital.jpg",
  "/assets/images/partners/ChandralakmiHospital.jpg",
 
  "/assets/images/partners/gandhihospital.jpg",
  "/assets/images/partners/gd.png"
];

const GDGoenkaPlacements = () => {
  return (
    <div className="placement-section overflow-hidden">
      <div className="placement-left">
        <h2>
         <em> 500+ </em><span className="highlight">Placements Partners</span>
        </h2>
        <p>
          Overwhelmed to share that our esteemed industry brand tie-ups are offering career-worthy placements to the brilliant students of GD Goenka Healthcare.
        </p>
      </div>
    
      <div className="placement-right">
        <div className="placement-divider"></div>
        <Swiper
          spaceBetween={20}
          slidesPerView={2}
           modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
    320: { slidesPerView: 2, spaceBetween: 40 },
    576: { slidesPerView: 2, spaceBetween: 30 },
    768: { slidesPerView: 3, spaceBetween: 40 },
    1200: { slidesPerView: 3.5, spaceBetween: 60 },
  }}
  className='pt-5 h-100'
        >
          {logos.map((src, idx) => (
            <SwiperSlide key={idx} className='d-flex justify-content-center align-items-center h-100' >
              <Image width={1000} height={1000} src={src} alt={`Logo ${idx + 1}`} className="logo-slide" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default GDGoenkaPlacements;
