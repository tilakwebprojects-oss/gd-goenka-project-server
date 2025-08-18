"use client";
import Slider from "react-slick";


const Images = [
   "assets/images/thumbs/replaced-logo.png",
  "assets/images/thumbs/mangliyatan-logo.jpeg",
  // "assets/images/thumbs/nsdc.jpg",
  "assets/images/thumbs/IOA.jpg",
  "assets/images/thumbs/ima.jpg",
  "assets/images/thumbs/GD-Goenka-University.jpg"
];


const AcadimicAssociation = () => {
  const settings = {
    slidesToShow: 5,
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
        settings: { slidesToShow: 6, arrows: false },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 5, arrows: false },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 2, arrows: false },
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
      className='brand wow fadeInUpBig mt-20'
      data-wow-duration='1s'
      data-wow-delay='.5s'
    >
      <div className='container container--lg'>
        <div className='brand-box py-80 px-16 bg-main-25 border border-neutral-30 rounded-16'>
          <h5 className='mb-40 text-center text-neutral-500'>
          Academic Associations
          </h5>
          <div className='container'>
            <Slider {...settings} className='brand-slider ' >
              {Images.map((item, index) => (
                <div className='brand-slider__item px-24 backgroundPartner' key={index}>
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

export default AcadimicAssociation;
