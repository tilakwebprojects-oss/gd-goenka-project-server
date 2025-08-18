"use client";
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


const PlacementParteners = () => {
  const settings = {
    slidesToShow:6,
    slidesToScroll: 4,
    loop: true,
     autoplay: true,
    autoplaySpeed: 2000,
    speed: 900,
    dots: false,
    pauseOnHover: true,
    arrows: false,
    infinite: true,
    responsive: [
      {
        breakpoint: 1399,
        settings: { slidesToShow: 5, arrows: false },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 4, arrows: false },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 3, arrows: false },
      },
      {
        breakpoint: 424,
        settings: { slidesToShow: 2, arrows: false },
      },
      {
        breakpoint: 359,
        settings: { slidesToShow: 2, arrows: false },
      },
    ],
  };
  return (
    <div
      className='brand wow fadeInUpBig placement-parteners-section'
    >
      <div className='container container--lg px-0'>
        <div className='brand-box p-20 bg-main-25 border border-neutral-30 rounded-16 d-flex align-items-center placement-parteners'>
          <h5 className='mb-0 text-center h-100 d-flex align-items-center borderleft' style={{color:"#123985"}}>
             PLACEMENT PARTNERS
          </h5>
          <div className='container'>
            <Slider {...settings} className='brand-slider'>
              {partnerImages.map((item, index) => (
                <div className='brand-slider__item px-md-24 backgroundPartner' key={index}>
                  <img src={item} alt='' style={{height:"103px",width:"100%",objectFit:"contain",mixBlendMode:"multiply"}}  />
                </div>)

              )}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacementParteners;
