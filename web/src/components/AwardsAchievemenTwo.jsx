"use client";
import Slider from "react-slick";


const Images = [
  "assets/images/thumbs/1610952170 (3).jpg",
  "assets/images/thumbs/1610952170 (2).jpg",
  "assets/images/thumbs/1610952171 (2).jpg",
  "assets/images/thumbs/1610952171 (1).jpg",
  "assets/images/thumbs/1610952171.jpg",
  "assets/images/thumbs/1610952169.jpg",
  "assets/images/thumbs/1610952170 (1).jpg",
  "assets/images/thumbs/1610952170.jpg"
];


const AwardsAchievementTwo = () => {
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
          centerMode: true,
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 5, arrows: false },
        centerMode: true,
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
      className='brand wow fadeInUpBig backgroundPartner overflow-hidden'
      data-wow-duration='1s'
      data-wow-delay='.5s'
    >
      <div className='container container--lg' >
        <div className='brand-box py-80 px-32 AcademicAssociation'>

          <div className="section-heading mb-32 text-center">
            <h2 className="mb-0 wow bounceIn text_heading fs-26 sm:fs-28 md:fs-32 xl:fs-36 xxl:fs-40 fw-semibold">Awards & Achievements</h2>
          </div>
          <Slider {...settings} className='brand-slider rounded-16' >
            {Images.map((item, index) => (
              <div className=' brand-slider__item new-brand-slider__item px-24 backgroundPartner' key={index} >
                <img src={item} alt='' style={{ height: "103px", width: "100%", objectFit: "contain", mixBlendMode: "multiply" }} />
              </div>)

            )}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default AwardsAchievementTwo;