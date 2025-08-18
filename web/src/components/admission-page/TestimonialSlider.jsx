'use client'
import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import SwiperCore, { Autoplay } from "swiper";
import "swiper/css";
import Image from 'next/image';
SwiperCore.use([Autoplay]);

const testimonials = [
  {
    _id: '684928a896964c110ab6f2ed',
    name: 'MUSKAN',
    image: 'https://cache.arramton.com/gd-goenka-2/17496249461860.6762732052679175.jpeg',
    message: 'I am muskan currently pursuing the DRIT (Diploma in Radiology and Imaging Technology). Thank you!!',
    rating: 5
  },
  {
    _id: '6849281c96964c110ab6f2bb',
    name: 'Vinay',
    image: 'https://cache.arramton.com/gd-goenka-2/17496247848080.09709245522907306.jpeg',
    message: 'I’m vinay pursuing the DRIT course at GD Goenka Healthcare. Highly recommended for anyone interested in radiology!',
    rating: 5
  },
  {
    _id: '67ed12d6137c53d56f4f8916',
    name: 'Vikas',
    image: 'https://cache.arramton.com/gd-goenka-2/17435900371380.5717214841454714.jpeg',
    message: 'I’m vikas pursuing the course at GD Goenka Healthcare. Highly recommended for anyone interested in radiology!',
    rating: 4
  },
  {
    _id: '67e297cbc548cb2776bf1f0d',
    name: 'Sidhanth kumar',
    image: 'https://cache.arramton.com/gd-goenka-2/17435892865780.9201635335239067.png',
    message: 'I am from BVoc RIT course under GD Goenka healthcare. It has good environment for studies. Thank you',
    rating: 5
  },
  {
    _id: '67e29493c548cb2776bf1ec5',
    name: 'BHAWNA',
    image: 'https://cache.arramton.com/gd-goenka-2/17435894013050.07706229145411925.jpeg',
    message: 'I am Bhawna, pursuing the course at GD Goenka Healthcare campus. The classroom is well-maintained. Thank you!!',
    rating: 5
  }
];


const TestimonialSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="slider-container">
        <div className="published-header">
        <h4 className="why-us-subheading">OUR TESTIMONIALS</h4>
        <h2 className="why-us-heading">
            Our Students'{" "}
            <span
              className="fw-semibold"
              style={{ color: "#123884", }}
            >
              Success Stories
            </span>
          </h2>
          {/* <p className="why-us-para text-center">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer a of type and when an when an unknown printer a unknown printer a scrambled it to book.</p> */}

      </div>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        // loop={true}
        centeredSlides={true}
        slidesPerView={1}
        spaceBetween={30}
        breakpoints={{
    320: { slidesPerView: 1, spaceBetween: 10 },
    576: { slidesPerView: 1, spaceBetween: 10 },
    768: { slidesPerView: 2, spaceBetween: 20 },
    1200: { slidesPerView: 2, spaceBetween: 30 },
  }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className='testimonial-slider'
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={t?.id}>
            <div className={`card ${index === activeIndex ? 'active' : ''}`}>
              <Image src={t?.image} alt={t.name} className="avatar" width={220} height={220}/>
              <div className="text-content">
                <p  style={{
    display: '-webkit-box',
    WebkitLineClamp: 5,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  }} >{t?.message}</p>
                <h4>{t?.name}</h4>
                <span>{t?.designation}</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default TestimonialSlider