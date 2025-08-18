'use client'
import React from 'react';
import Slider from 'react-slick';

const Images = [
   "assets/images/thumbs/replaced-logo.png",
  "assets/images/thumbs/mangliyatan-logo.jpeg",
  // "assets/images/thumbs/nsdc.jpg",
  "assets/images/thumbs/IOA.jpg",
  "assets/images/thumbs/ima.jpg",
  "assets/images/thumbs/GD-Goenka-University.jpg"
];

const AcademicAssociations = () => {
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
    <div className="text-center pt-5 mt-20 bg-[#FDF7F3] academic-association">
      <div className='container'>
      <h2 className="main-heading">
  Academic{" "}<span className="bold-orange">Associations</span>
</h2>

      <div className="mt-48 px-4">
        <Slider {...settings}>
          {Images.map((img, idx) => (
            <div className='brand-slider__item backgroundPartner_landing' key={idx}>
              <img
                src={img} // Replace with your actual image path
                alt={`Logo ${idx + 1}`}
                style={{
                  maxHeight: '80px',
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

export default AcademicAssociations;