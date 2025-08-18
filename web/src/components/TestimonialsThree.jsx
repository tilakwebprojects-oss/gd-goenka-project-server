"use client";
import { useRef } from "react";
import Slider from "react-slick";

const TestimonialsThree = ({ testimonials }) => {
  const sliderRef = useRef(null);
  const settings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    speed: 900,
    dots: false,
    pauseOnHover: true,
    arrows: false,
    draggable: false,
    infinite: true,
    centerMode: true,
    centerPadding: "0px",

    responsive: [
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
    <section className="testimonials-three py-120 bg-main-25 position-relative z-1 overflow-hidden">
      <img
        src="assets/images/shapes/shape2.png"
        alt=""
        className="shape two animation-scalation"
      />
      <img
        src="assets/images/shapes/shape6.png"
        alt=""
        className="shape four animation-scalation"
      />
      <img
        src="assets/images/shapes/shape4.png"
        alt=""
        className="shape one animation-scalation"
      />
      <div className="container">
        <div className="row gy-4 align-items-center flex-wrap-reverse">
          <div className="col-xl-7">
            <Slider
              ref={sliderRef}
              {...settings}
              className="testimonials-three-slider"
            >
              {/* {testimonials?.map((testimonial,idx) => (
                <div key={String(idx)} className="testimonials-three-item bg-white p-24 rounded-12 box-shadow-md">
                  <div className="w-90 h-90 rounded-circle position-relative mb-4">
                    <img
                      src={testimonial?.image}
                      alt=""
                      className="cover-img rounded-circle"
                    />
                    <span className="w-40 h-40 bg-main-two-600 flex-center border border-white border-2 rounded-circle position-absolute inset-block-end-0 inset-inline-end-0 mt--5 me--5">
                      <img
                        src="assets/images/icons/quote-two-icon.png"
                        alt=""
                      />
                    </span>
                  </div>
                  <p className="text-neutral-500 my-24">
                    {testimonial?.message}
                  </p>
                  <ul className="flex-align gap-8 mb-16">
                    {Array.from({length:testimonial.rating}).map((_, idx) => (
                      <li key={String(idx)} className="text-warning-600 text-xl d-flex"> 
                        <i className="ph-fill ph-star" />
                      </li>
                    ))}
                  </ul>
                  <h4 className="mb-16 text-lg">{testimonial?.name}</h4>
                  <span className="text-neutral-500">{testimonial?.designation}</span>
                </div>
              ))} */}

              <div className="container text-center bg-white p-5">
                <video
                  src="https://cache.arramton.com/dating_him/17435876786970.38757346071714327.mp4"
                  className="w-100 h-auto rounded-12"
                  controls
                  onContextMenu={(e) => e.preventDefault()} // disables right-click
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                />
              </div>
              <div className="container text-center bg-white p-5">
                <video
                  src="https://cache.arramton.com/dating_him/17435881535890.8834336687548985.mp4"
                  className="w-100 h-auto rounded-12"
                  controls
                  onContextMenu={(e) => e.preventDefault()} // disables right-click
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                />
              </div>
              <div className="container text-center bg-white p-5">
                <video
                  src="https://cache.arramton.com/dating_him/17435882053520.7882709842467004.mp4"
                  className="w-100 h-auto rounded-12"
                  controls
                  onContextMenu={(e) => e.preventDefault()} // disables right-click
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                />
              </div>
              <div className="container text-center bg-white p-5">
                <video
                  src="https://cache.arramton.com/dating_him/17435882365150.5587721639007084.mp4"
                  className="w-100 h-auto rounded-12"
                  controls
                  onContextMenu={(e) => e.preventDefault()} // disables right-click
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                />
              </div>
              <div className="container text-center bg-white p-5">
                <video
                  src="https://cache.arramton.com/gd-goenka-2/17491153967660.9334919926359793.mp4"
                  className="w-100 h-auto rounded-12"
                  controls
                  onContextMenu={(e) => e.preventDefault()} // disables right-click
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                />
              </div>
            </Slider>
          </div>
          <div className="col-xl-5 ps-xl-5">
            <div className="flex-align d-inline-flex gap-8 mb-16 wow bounceInDown">
              <span className="text-main-600 text-2xl d-flex">
                <i className="ph-bold ph-book-open" />
              </span>
              <h5 className="text-main-600 mb-0">Penned by Partners</h5>
            </div>
            <h2 className="mb-24 wow bounceInRight">
              Praising Statements from Proud Franchise Partners.
            </h2>
            <p className="text-neutral-500 text-line-4 wow bounceInUp">
              Read the experiences of our proud franchise partners as they share
              their journey with GD Goenka Healthcare. Their testimonials
              highlight the success, growth, and impact of partnering with a
              premier brand in healthcare education.
            </p>
            <div className="flex-align gap-16 mt-40">
              <button
                type="button"
                id="testimonials-three-prev"
                onClick={() => sliderRef.current.slickPrev()}
                className=" slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-48 h-48"
              >
                <i className="ph ph-caret-left" />
              </button>
              <button
                type="button"
                id="testimonials-three-next"
                onClick={() => sliderRef.current.slickNext()}
                className=" slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1 w-48 h-48"
              >
                <i className="ph ph-caret-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsThree;
