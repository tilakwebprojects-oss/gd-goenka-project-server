"use client";
import Link from "next/link";
import { useRef } from "react";
import Slider from "react-slick";

const InstructorOne = () => {
  const instructorSliderRef = useRef(null);


  const imagePaths = [
    // { imagePath: "assets/images/thumbs/logo (3).png", name: "GD Goenka Healthcare Academy" },
    { imagePath: "assets/images/thumbs/Healthcare.png", name: "GD Goenka Healthcare", url:"https://www.gdgoenkahealthcare.com/" },

    { imagePath: "assets/images/thumbs/ToddlerHouse.jpg", name: "GD Goenka Toddler House", url:"https://www.gdgoenkatoddlerhouse.com/" },
    { imagePath: "assets/images/thumbs/global school.jpg", name: " GD Goenka Global School", url:"https://gdgws.gdgoenka.com/#" },
    { imagePath: "assets/images/thumbs/59026106978.png", name: "GD Goenka La Petite", url:"https://www.gdgoenkalapetite.com/" },
    { imagePath: "assets/images/thumbs/GD Goenka World School.jpg", name: "GD Goenka World School", url:"https://gdgws.gdgoenka.com/#" },
    { imagePath: "assets/images/thumbs/university.jpg", name: "GD Goenka University", url:"https://www.gdgoenkauniversity.com/" },
    // { imagePath: "assets/images/thumbs/30 y logo.png", },
    // { imagePath: "assets/images/thumbs/30 y logo - curved.png" },
  ];

  const data = [
    {
      name: "GD Goenka Toddler House"
    },
    {
      name: "GD Goenka World School"
    },
    {
      name: "GD Goenka University"
    },
    {
      name: "GD Goenka La Petite"
    },
    {
      name: " GD Goenka Global School"
    },
    {
      name: " GD Goenka  Public School"
    },
    {
      name: "GD Goenka Healthcare"
    },
    {
      name: "GD Goenka Tourism"
    },


  ]

  const settings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    // autoplay: true,
    autoplaySpeed: 2000,
    speed: 1500,
    dots: false,
    pauseOnHover: true,
    arrows: false,
    infinite: true,
    responsive: [
      {
        breakpoint: 1299,
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  };

  return (
    <section className='instructor py-120 bg-main-25 position-relative z-1'>
      <img
        src='assets/images/shapes/shape2.png'
        alt=''
        className='shape one animation-scalation'
      />
      <img
        src='assets/images/shapes/shape6.png'
        alt=''
        className='shape six animation-scalation'
      />
      <div className='container'>
        <div className='section-heading text-center'>
          <h2 className='mb-24 wow bounceIn'>About GD Goenka Group</h2>
          <p className=' wow bounceInUp'>
          The pioneer of advanced education, crafting future polymaths through innovation, knowledge, and unparalleled opportunities for success!
          </p>
        </div>
        <Slider
          {...settings}
          ref={instructorSliderRef}
          className='instructor-slider'
        >
          {imagePaths?.map((x) => {
            return <div
              className='instructor-item scale-hover-item bg-white rounded-16 p-12 h-100 border border-neutral-30'
              data-aos='fade-up'
              data-aos-duration={200}
            >
              <div className='rounded-12 overflow-hidden position-relative '>
                <Link
                  href={x?.url}
                  className='w-100 h-100 d-flex align-items-end'
                  target="_blank"
                >
                  <img
                    style={{ objectFit: "contain", height: "344px" }}
                    src={x?.imagePath}
                    alt='Course Image'
                    className=' rounded-12 cover-img transition-2'
                  />
                </Link>
              </div>
              <div className='p-24 position-relative'>
                {/* <div className='social-infos'>
                  <ul className='social-list flex-align flex-column gap-12 mb-12'>
                    <li className='social-list__item'>
                      <a
                        href='https://www.facebook.com'
                        className=' flex-center border border-white text-white w-44 h-44 rounded-circle text-xl hover-text-main hover-bg-white'
                      >
                        <i className='ph-bold ph-facebook-logo' />
                      </a>
                    </li>
                    <li className='social-list__item'>
                      <a
                        href='https://www.twitter.com'
                        className=' flex-center border border-white text-white w-44 h-44 rounded-circle text-xl hover-text-main hover-bg-white'
                      >
                        <i className='ph-bold ph-twitter-logo' />
                      </a>
                    </li>
                    <li className='social-list__item'>
                      <a
                        href='https://www.linkedin.com'
                        className=' flex-center border border-white text-white w-44 h-44 rounded-circle text-xl hover-text-main hover-bg-white'
                      >
                        <i className='ph-bold ph-instagram-logo' />
                      </a>
                    </li>
                  </ul>
                  <button className='social-infos__button flex-center w-44 h-44 bg-white text-main-600 rounded-circle text-2xl transition-2'>
                    <i className='ph-bold ph-plus' />
                  </button>
                </div> */}
                <div className=''>
                  <h4 className='mb-28 pb-24 border-bottom border-neutral-50 mb-24 border-dashed border-0'>
                    {x.name}
                   
                  </h4>
                  {/* <div className='flex-between gap-8 flex-wrap mb-16'>
            <div className='flex-align gap-8'>
              <span className='text-neutral-700 text-2xl d-flex'>
                <i className='ph-bold ph-lightbulb' />
              </span>
              <span className='text-neutral-700 text-lg fw-medium'>
                Web Developer
              </span>
            </div>
            <div className='flex-align gap-8'>
              <span className='text-neutral-700 text-2xl d-flex'>
                <i className='ph-bold ph-watch' />
              </span>
              <span className='text-neutral-700 text-lg fw-medium'>
                7 Course
              </span>
            </div>
          </div> */}
                  {/* <div className='flex-between gap-8 flex-wrap'>
            <div className='flex-align gap-8'>
              <span className='text-neutral-700 text-2xl d-flex'>
                <i className='ph-bold ph-users' />
              </span>
              <span className='text-neutral-700 text-lg fw-medium'>
                15k Students
              </span>
            </div>
            <div className='flex-align gap-4'>
              <span className='text-2xl fw-medium text-warning-600 d-flex'>
                <i className='ph-fill ph-star' />
              </span>
              <span className='text-lg text-neutral-700'>
                4.6
                <span className='text-neutral-100'>(2.4k)</span>
              </span>
            </div>
          </div> */}
                </div>
                {/* <div className='pt-24 border-top border-neutral-50 mt-28 border-dashed border-0'>
          <Link
            href='/instructor-details'
            className='flex-align gap-8 text-main-600 hover-text-decoration-underline transition-1 fw-semibold'
            tabIndex={0}
          >
            View Profile
            <i className='ph ph-arrow-right' />
          </Link>
        </div> */}
              </div>
            </div>
          })}





        </Slider>

        <div className='flex-align gap-16 mt-40 justify-content-center'>
          <button
            type='button'
            id='instructor-prev'
            onClick={() => instructorSliderRef.current.slickPrev()}
            className='slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-48 h-48'
          >
            <i className='ph ph-caret-left' />
          </button>
          <button
            type='button'
            id='instructor-next'
            onClick={() => instructorSliderRef.current.slickNext()}
            className='slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-48 h-48'
          >
            <i className='ph ph-caret-right' />
          </button>
        </div>
      </div>
    </section>
  );
};

export default InstructorOne;
